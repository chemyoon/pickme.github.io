import { useEffect, useRef, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import TopBar from './components/TopBar.jsx'
import StudentGrid from './components/StudentGrid.jsx'
import PickModal from './components/PickModal.jsx'
import HistoryPanel from './components/HistoryPanel.jsx'
import ForcedModal from './components/ForcedModal.jsx'

const INITIAL_COUNT = 24
const FORCED_KEY = 'rp_forced'

function makeStudents(n) {
  return Array.from({ length: n }, (_, i) => ({ id: i + 1, name: String(i + 1) }))
}

// 고정 번호 localStorage 로드 (길이 5 보정).
function loadForced() {
  try {
    const r = JSON.parse(localStorage.getItem(FORCED_KEY))
    if (Array.isArray(r)) {
      const a = r.map((x) => String(x ?? ''))
      while (a.length < 5) a.push('')
      return a.slice(0, 5)
    }
  } catch {
    /* ignore */
  }
  return ['', '', '', '', '']
}

// Fisher–Yates 셔플 후 n개 추출.
function sample(arr, n) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a.slice(0, n)
}

export default function App() {
  const [title, setTitle] = useState('새로운 랜덤뽑기')
  const [students, setStudents] = useState(() => makeStudents(INITIAL_COUNT))
  const [nextId, setNextId] = useState(INITIAL_COUNT + 1)

  const [excludePicked, setExcludePicked] = useState(true)
  const [hideResult, setHideResult] = useState(true)
  const [flipEffect, setFlipEffect] = useState(true)

  const [pickCount, setPickCount] = useState(1)
  const [excludedIds, setExcludedIds] = useState([])
  const [history, setHistory] = useState([])

  const [modalOpen, setModalOpen] = useState(false)
  const [picked, setPicked] = useState([])
  const [revealedIds, setRevealedIds] = useState([])
  const [showHistory, setShowHistory] = useState(false)
  const committedRef = useRef(false)

  // 고정 번호('타이머' 메뉴에 숨김).
  const [forced, setForced] = useState(loadForced)
  const [showForced, setShowForced] = useState(false)
  const saveForced = (vals) => {
    const v = vals.map((x) => String(x ?? '').trim()).slice(0, 5)
    while (v.length < 5) v.push('')
    setForced(v)
    try {
      localStorage.setItem(FORCED_KEY, JSON.stringify(v))
    } catch {
      /* ignore */
    }
  }

  const available = excludePicked
    ? students.filter((s) => !excludedIds.includes(s.id))
    : students

  const maxPick = Math.max(1, available.length)
  // 풀 크기 변하면 pickCount 보정.
  useEffect(() => {
    if (pickCount > maxPick) setPickCount(maxPick)
  }, [maxPick, pickCount])

  const allRevealed =
    picked.length > 0 && picked.every((p) => revealedIds.includes(p.id))

  // 전부 공개되면 1회만 기록/제외 커밋.
  useEffect(() => {
    if (modalOpen && allRevealed && !committedRef.current) {
      committedRef.current = true
      if (excludePicked) {
        setExcludedIds((prev) => [
          ...new Set([...prev, ...picked.map((p) => p.id)]),
        ])
      }
      setHistory((prev) => [
        {
          id: Date.now(),
          time: new Date().toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }),
          names: picked.map((p) => p.name),
        },
        ...prev,
      ])
    }
  }, [modalOpen, allRevealed, excludePicked, picked])

  // ── 학생 편집 ──
  const addStudent = () => {
    setStudents((prev) => [...prev, { id: nextId, name: String(nextId) }])
    setNextId((n) => n + 1)
  }
  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id))
    setExcludedIds((prev) => prev.filter((x) => x !== id))
  }
  const renameStudent = (id, name) =>
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, name } : s)))

  // ── 뽑기 ──
  const runPick = () => {
    const pool = available
    committedRef.current = false
    if (pool.length === 0) {
      setPicked([])
      setRevealedIds([])
      setModalOpen(true)
      return
    }
    const n = Math.min(pickCount, pool.length)

    // 고정 번호: pool 안에 존재하는 것만, 중복 제거, 입력 순서대로.
    const forcedNames = [...new Set(forced.map((v) => v.trim()).filter(Boolean))]
    const forcedStudents = []
    for (const nm of forcedNames) {
      const st = pool.find((s) => s.name === nm && !forcedStudents.includes(s))
      if (st) forcedStudents.push(st)
    }
    const forcedUsed = forcedStudents.slice(0, n)
    const rest = pool.filter((s) => !forcedUsed.includes(s))
    const fill = sample(rest, n - forcedUsed.length)
    // 고정 + 랜덤 합쳐 다시 셔플 → 고정이 항상 앞에 오지 않게.
    const result = sample([...forcedUsed, ...fill], n)

    setPicked(result)
    const startRevealed = !flipEffect && !hideResult
    setRevealedIds(startRevealed ? result.map((r) => r.id) : [])
    setModalOpen(true)
  }

  const flipOne = (id) =>
    setRevealedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  const flipAll = () => setRevealedIds(picked.map((p) => p.id))

  const closeModal = () => {
    setModalOpen(false)
    setPicked([])
    setRevealedIds([])
  }

  const resetPick = () => {
    if (excludedIds.length === 0 && history.length === 0) return
    if (!window.confirm('뽑기 기록과 제외된 학생을 모두 초기화할까요?')) return
    setExcludedIds([])
    setHistory([])
  }

  return (
    <div className="app">
      <TopBar
        excludePicked={excludePicked}
        setExcludePicked={setExcludePicked}
        hideResult={hideResult}
        setHideResult={setHideResult}
        flipEffect={flipEffect}
        setFlipEffect={setFlipEffect}
        onOpenHistory={() => setShowHistory(true)}
        onReset={resetPick}
      />

      <div className="body">
        <Sidebar
          onAction={(a) => {
            if (a === 'forced') setShowForced(true)
          }}
        />

        <main className="main">
          <div className="content">
            <input
              className="title-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="뽑기 이름"
            />

            <StudentGrid
              students={students}
              excludedIds={excludedIds}
              excludePicked={excludePicked}
              onAdd={addStudent}
              onRemove={removeStudent}
              onRename={renameStudent}
            />
          </div>

          <div className="bottombar">
            <div className="count-picker">
              <select
                className="count-select"
                value={Math.min(pickCount, maxPick)}
                onChange={(e) => setPickCount(Number(e.target.value))}
              >
                {Array.from({ length: maxPick }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <span className="count-unit">명</span>
            </div>
            <button type="button" className="btn-pick" onClick={runPick}>
              뽑기
            </button>
          </div>
        </main>
      </div>

      {modalOpen && (
        <PickModal
          title={title}
          picked={picked}
          revealedIds={revealedIds}
          flipEffect={flipEffect}
          allRevealed={allRevealed}
          empty={picked.length === 0}
          onFlipOne={flipOne}
          onFlipAll={flipAll}
          onRepick={runPick}
          onClose={closeModal}
        />
      )}

      {showHistory && (
        <HistoryPanel
          history={history}
          onClose={() => setShowHistory(false)}
          onClear={() => setHistory([])}
        />
      )}

      {showForced && (
        <ForcedModal
          initial={forced}
          onSave={saveForced}
          onClose={() => setShowForced(false)}
        />
      )}
    </div>
  )
}
