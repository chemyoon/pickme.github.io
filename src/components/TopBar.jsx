import Toggle from './Toggle.jsx'
import mascot from '../assets/mascot.png'

// 상단바: 로고 + 브레드크럼 + 토글 3개 + 기록/초기화 버튼.
export default function TopBar({
  excludePicked,
  setExcludePicked,
  hideResult,
  setHideResult,
  flipEffect,
  setFlipEffect,
  onOpenHistory,
  onReset,
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <img className="logo-mark" src={mascot} alt="티처캔" />
        <span className="logo-text">티처캔</span>
        <span className="collapse">«</span>
      </div>
      <div className="topbar-right">
        <nav className="breadcrumb">
          <span className="crumb-home">티처캔</span>
          <span className="crumb-sep">/</span>
          <img className="crumb-icon" src={mascot} alt="" />
          <span className="crumb-current">랜덤뽑기</span>
        </nav>
        <div className="topbar-controls">
          <Toggle
            label="뽑힌 학생 제외"
            checked={excludePicked}
            onChange={setExcludePicked}
          />
          <Toggle
            label="결과 숨기기"
            checked={hideResult}
            onChange={setHideResult}
          />
          <Toggle
            label="카드 쉬기 효과"
            checked={flipEffect}
            onChange={setFlipEffect}
          />
          <button type="button" className="btn btn-ghost" onClick={onOpenHistory}>
            뽑기 기록
          </button>
          <button type="button" className="btn btn-rose" onClick={onReset}>
            뽑기 초기화
          </button>
        </div>
      </div>
    </header>
  )
}
