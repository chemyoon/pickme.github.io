import { useState } from 'react'
import mascotCan from '../assets/mascot-can.png'

// 학생 카드 그리드 + "학생 추가" 카드.
// excludePicked ON 이고 뽑힌 학생이면 마스코트(face-down)로 표시 (roulette.png 상태).
export default function StudentGrid({
  students,
  excludedIds,
  excludePicked,
  onAdd,
  onRemove,
  onRename,
}) {
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState('')

  const startEdit = (s) => {
    setEditingId(s.id)
    setDraft(s.name)
  }
  const commitEdit = () => {
    if (editingId != null) onRename(editingId, draft.trim() || String(editingId))
    setEditingId(null)
  }

  return (
    <div className="grid">
      {students.map((s) => {
        const hidden = excludePicked && excludedIds.includes(s.id)
        return (
          <div
            key={s.id}
            className={`card ${hidden ? 'card-hidden' : ''}`}
            onDoubleClick={() => !hidden && startEdit(s)}
            title={hidden ? '뽑힌 학생' : '더블클릭으로 이름 수정'}
          >
            {!hidden && students.length > 1 && (
              <button
                type="button"
                className="card-remove"
                onClick={() => onRemove(s.id)}
                aria-label="학생 삭제"
              >
                ×
              </button>
            )}
            {hidden ? (
              <img className="card-mascot" src={mascotCan} alt="뽑힌 학생" />
            ) : editingId === s.id ? (
              <input
                className="card-edit"
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={commitEdit}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitEdit()
                  if (e.key === 'Escape') setEditingId(null)
                }}
              />
            ) : (
              <span className="card-name">{s.name}</span>
            )}
          </div>
        )
      })}

      <button type="button" className="card card-add" onClick={onAdd}>
        <span className="card-add-plus">＋</span>
        <span className="card-add-text">학생 추가</span>
      </button>
    </div>
  )
}
