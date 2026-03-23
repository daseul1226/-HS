const modules = [
  {
    name: '학생 관리',
    status: '핵심',
    description: '입학 등록, 반배정, 성향 메모, 레벨테스트 기록을 통합 관리합니다.',
  },
  {
    name: '출결 관리',
    status: '자동화',
    description: 'QR/수동 체크를 병행하고 지각·결석 시 학부모 알림을 즉시 전송합니다.',
  },
  {
    name: '성적 분석',
    status: 'NEW',
    description: '영어 기말고사/내신 분석과 수학 단원별 성취도를 대시보드로 제공합니다.',
  },
  {
    name: '상담 기록',
    status: '중요',
    description: '학생/학부모 상담 이력과 액션 아이템을 남겨 누락 없이 후속 관리합니다.',
  },
  {
    name: '수납·정산',
    status: '필수',
    description: '수강료 청구, 납부 확인, 미납 리마인드, 월별 정산 리포트를 제공합니다.',
  },
  {
    name: '공지·메시지',
    status: '연동',
    description: '반별 공지, 시험 안내, 숙제 알림을 템플릿으로 빠르게 발송합니다.',
  },
];

const timeline = [
  { time: '14:30', text: '초6 심화수학 A반 입실 체크' },
  { time: '16:10', text: '중2 영어 내신 특강 출결 완료' },
  { time: '18:00', text: '고1 수학 클리닉 과제 점검' },
  { time: '20:20', text: '고2 영어 모의고사 분석 피드백' },
];

const notices = [
  '3월 4주차 학부모 상담 예약 링크 발송 완료',
  '중간고사 대비반 시간표 변경 안내 (3/25 적용)',
  '초등부 단어 테스트 결과 리포트 자동 발송 예정',
  '미납 2건: 앱 푸시 + 문자 리마인드 발송 필요',
];

const moduleRoot = document.getElementById('modules');
const timelineRoot = document.getElementById('timeline');
const noticeRoot = document.getElementById('notices');

moduleRoot.innerHTML = modules
  .map(
    (item) => `
      <article class="module-card">
        <h3>${item.name}<span class="badge">${item.status}</span></h3>
        <p>${item.description}</p>
      </article>
    `,
  )
  .join('');

timelineRoot.innerHTML = timeline
  .map((item) => `<li><time>${item.time}</time>${item.text}</li>`)
  .join('');

noticeRoot.innerHTML = notices.map((item) => `<li>${item}</li>`).join('');

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      console.info('서비스워커 등록 실패');
    });
  });
}
