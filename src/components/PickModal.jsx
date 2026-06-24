import mascotCan from '../assets/mascot-can.png'

// 뽑기 결과 모달. 카드 뒷면(마스코트) → 클릭/모두뒤집기로 앞면(이름) 공개.
export default function PickModal({
  title,
  picked,
  revealedIds,
  flipEffect,
  allRevealed,
  onFlipOne,
  onFlipAll,
  onRepick,
  onClose,
  empty,
}) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <span className="modal-title">{title}</span>
          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          {empty ? (
            <div className="modal-empty">모든 학생이 이미 뽑혔어요. 뽑기 초기화 후 다시 시도하세요.</div>
          ) : (
            <div className="pick-row" style={{ '--n': picked.length }}>
              {picked.map((s, i) => {
                const open = revealedIds.includes(s.id)
                return (
                  <button
                    type="button"
                    key={s.id}
                    className={`flip-card ${flipEffect ? 'anim' : ''}`}
                    style={{ transitionDelay: flipEffect ? `${i * 90}ms` : '0ms' }}
                    onClick={() => onFlipOne(s.id)}
                  >
                    <div className={`flip-inner ${open ? 'revealed' : ''}`}>
                      <div className="flip-front">
                        <img className="flip-mascot" src={mascotCan} alt="" />
                      </div>
                      <div className="flip-back">
                        <span className="pick-name">{s.name}</span>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {!empty && (
          <div className="modal-foot">
            {allRevealed ? (
              <button type="button" className="btn-big btn-rose" onClick={onRepick}>
                다시 뽑기
              </button>
            ) : (
              <button type="button" className="btn-big btn-rose" onClick={onFlipAll}>
                모두 뒤집기
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
