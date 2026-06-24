// Sidebar menu — 티처캔 레퍼런스 그대로. active 항목만 동작, 나머지는 표시용.
export const menuSections = [
  {
    title: '메뉴',
    items: [
      { icon: '⏱️', label: '타이머', action: 'forced' },
      { icon: '🔁', label: '루틴타이머' },
      { icon: '🕐', label: '시계' },
      { icon: '⏲️', label: '스톱워치' },
      { icon: '👥', label: '그룹 스톱워치' },
      { icon: '🔳', label: 'QR코드' },
      { icon: '🔀', label: '랜덤뽑기', active: true },
      { icon: '🎲', label: '랜덤 모둠 뽑기' },
      { icon: '🎡', label: '룰렛 돌리기' },
      { icon: '🎵', label: '음악신청' },
      { icon: '💬', label: '알림장 문구 추천' },
      { icon: '🧰', label: '벌크 도우미', badge: 'New' },
      { icon: '🗳️', label: '투표하기', badge: 'New' },
    ],
  },
  {
    title: '수업 도구',
    items: [
      { icon: '🔢', label: '숫자 위어세기', badge: 'New' },
      { icon: '📦', label: '직육면체 부피 구하기', badge: 'New' },
    ],
  },
  {
    title: '데이터 관리',
    items: [
      { icon: '🧑', label: '학생 데이터 관리' },
      { icon: '🗂️', label: '로필 데이터 관리' },
    ],
  },
  {
    title: '도움',
    items: [
      { icon: '💡', label: '피드백' },
      { icon: '⚙️', label: '설정' },
      { icon: '📄', label: '약관/정책' },
    ],
  },
]
