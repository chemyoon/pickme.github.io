// 뽑기 기록 드로어.
export default function HistoryPanel({ history, onClose, onClear }) {
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <span className="drawer-title">뽑기 기록</span>
          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="drawer-body">
          {history.length === 0 ? (
            <div className="drawer-empty">아직 뽑기 기록이 없어요.</div>
          ) : (
            history.map((h) => (
              <div className="history-item" key={h.id}>
                <div className="history-time">{h.time}</div>
                <div className="history-names">
                  {h.names.map((n, i) => (
                    <span className="history-chip" key={i}>
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
        {history.length > 0 && (
          <div className="drawer-foot">
            <button type="button" className="btn btn-ghost" onClick={onClear}>
              기록 지우기
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
