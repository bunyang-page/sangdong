// 현장마다 이 파일만 바꾸면 됩니다.
window.SITE = {
  // Apps Script 웹앱 주소 (배포 후 붙여 넣기). 'TEST' 이면 실제 저장 없이 화면만 확인
  api: 'https://script.google.com/macros/s/AKfycbwvQukO_zzcvVCl5HBzYpSdr0jcAYrbGWgzIciBBwy8Hot_q-MVOh5C_moLDsryTuyw0Q/exec',

  name: '상동역 롯데캐슬 시그니처',
  phone: '010-5105-3213',          // 전화연결 버튼 번호 (테스트용, 원래 010-6603-7916)
  manager: '이현수 팀장',           // 신청 완료 문구·개인정보 받는 사람

  // 상세페이지 이미지 (img 폴더, 위에서부터 순서대로). 문자열 = 이미지, {label} = 구역 제목, {call} = 전화 버튼
  blocks: [
    'popup_20.jpg',
    'main_10.jpg', 'main_2.jpg', 'main_3.jpg', 'main_4.jpg',
    { call: true },
    { label: '입지안내', id: 'loc' },
    'loc_1.jpg', 'loc_2.jpg', 'loc_10.jpg', 'loc_4.jpg', 'loc_5.jpg', 'loc_6.jpg',
    { label: '프리미엄', id: 'pre' },
    'pre_1.jpg', 'pre_2.jpg', 'pre_3.jpg',
    { label: '단지안내', id: 'site' },
    'dz_100.jpg', 'comm_1.jpg', 'comm_2.jpg', 'comm_3.jpg', 'comm_4.jpg', 'comm_5.jpg',
    { label: '타입안내', id: 'type' },
    'type_1.jpg', 'type_2.jpg', 'type_3.jpg', 'type_4.jpg', 'type_5.jpg', 'type_6.jpg', 'type_7.jpg', 'type_8.jpg', 'type_9.jpg',
    { call: true }
  ],
  header: '010-6603-7916.jpg',
  banner: ['담당자 예약제로 운영되오니', '방문전 사전예약 부탁드립니다'],

  times: ['10시 이전', '10:00 ~ 11:00', '11:00 ~ 12:00', '12:00 ~ 13:00', '13:00 ~ 14:00', '14:00 ~ 15:00', '15:00 ~ 16:00', '16:00 ~ 17:00', '17:00 ~ 18:00']
};
