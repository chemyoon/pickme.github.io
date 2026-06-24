import { useState } from 'react'

// '타이머' 메뉴로 위장한 고정 번호 입력. 여기 넣은 번호는 랜덤뽑기에 반드시 포함.
export default function ForcedModal({ initial, onSave, onClose }) {
  const [vals, setVals] = useState(() => {
    const a = [...(initial || [])]
    while (a.length < 5) a.push('')
    return a.slice(0, 5)
  })

  const setAt = (i, v) =>
    setVals((prev) =>
      prev.map((x, idx) => (idx === i ? v.replace(/[^0-9]/g, '') : x)),
    )

  const clear = () => setVals(['', '', '', '', ''])
  const save = () => {
    onSave(vals)
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="forced-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <span className="modal-title">타이머</span>
          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="forced-body">
          <p className="forced-hint">
            랜덤뽑기에 반드시 포함할 번호 (최대 5개)
          </p>
          <div className="forced-inputs">
            {vals.map((v, i) => (
              <input
                key={i}
                className="forced-input"
                inputMode="numeric"
                placeholder="-"
                maxLength={4}
                value={v}
                onChange={(e) => setAt(i, e.target.value)}
              />
            ))}
          </div>
          <p className="forced-note">
            빈 칸은 무시돼요. 저장한 번호는 뽑기 시 항상 나오고, 나머지 인원은
            그 번호를 제외하고 랜덤으로 뽑혀요.
          </p>
        </div>

        <div className="forced-foot">
          <button type="button" className="btn btn-ghost" onClick={clear}>
            비우기
          </button>
          <button type="button" className="btn-big btn-rose" onClick={save}>
            저장
          </button>
        </div>
      </div>
    </div>
  )
}
