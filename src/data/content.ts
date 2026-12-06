import type { Activity, Content, ContentArea, LearningMaterial, Notice } from '../types/content';
import keyring from '../assets/activities/festival-keyring.webp';
import court from '../assets/activities/sports-court.webp';
import painting from '../assets/activities/painting-tools.webp';

const activityRecords: Activity[] = [
  {
    area: 'activities', id: '2026-stepping-stones', field: 'culture', title: '제21회 징검다리 축제',
    date: '2026.10.17', place: '의정부시청 모두의운동장', role: '주관',
    image: { src: keyring, alt: '나무 구슬로 만든 열쇠고리' },
    summary: '장애인과 비장애인이 짝을 이뤄 체험 부스를 돌고 운동회에 참여했습니다.',
    body: '의정부시지회가 마련한 축제에 장애인과 비장애인 등 약 400명이 모였습니다. 참가자들은 한궁과 슐런을 체험하고 키링이나 반려식물을 만들었습니다. 기념식에 이어 열린 명랑운동회에서도 함께 경기에 참여했습니다.',
    sources: [
      { label: '한북신문 · 2026년 10월 19일 현장 보도', url: 'https://www.hbnews.kr/news/articleView.html?idxno=29750' },
      { label: '신아일보 · 축제 프로그램과 현장 사진', url: 'https://www.shinailbo.co.kr/news/articleView.html?idxno=5073750' },
      { label: '의정부시의회 · 징검다리 축제를 다룬 행정사무감사 회의록', url: 'https://ujbcl.go.kr/cms/mntsViewer.do?mntsId=5526' },
    ],
  },
  {
    area: 'activities', id: '2025-modu-meeting', field: 'community', title: '모두의운동장 개방 3주년 간담회',
    date: '2025.11.17', place: '의정부시청 모두의운동장', role: '참석',
    image: { src: court, alt: '초록색 운동장에 놓인 주황색 훈련용 콘' },
    summary: '의정부시지회가 운동장을 이용해 온 지역 복지기관들과 현장 간담회에 참석했습니다.',
    body: '의정부시는 시청 안의 운동장을 시민에게 개방한 지 3년을 맞아 간담회를 열었습니다. 지회를 비롯한 참여기관 관계자들은 운동 프로그램을 참관하고 시설을 이용하며 관찰한 변화에 대해 의견을 나눴습니다.',
    sources: [{ label: '뉴스핌 · 2025년 11월 18일 보도', url: 'https://www.newspim.com/news/view/20251118001059' }],
  },
  {
    area: 'activities', id: '2025-kang-exhibition', field: 'culture', title: '강석준 작가 멸종위기 동물 그림전 개막식',
    date: '2025.09.01', place: '의정부시청 태조홀 앞 시민갤러리', role: '회원 참석',
    image: { src: painting, alt: '푸른 물감이 묻은 붓과 수채화 팔레트' },
    summary: '지회 회원들이 강석준 작가의 전시 개막식에 참석했습니다.',
    body: '강석준 작가는 멸종위기 동물을 그린 작품을 전시했습니다. 지회와 세움주간활동센터 회원들이 함께한 개막식에서 작가는 김동근 의정부시장에게 작품을 직접 소개했습니다.',
    sources: [{ label: '인천일보 · 전시 개막식 현장 보도', url: 'https://v.daum.net/v/1HlY8lVZ5k' }],
  },
  {
    area: 'activities', id: '2023-family-meeting', field: 'community', title: '발달장애인 위기 대응을 위한 의정부시장 간담회',
    date: '2023.02.21', place: '의정부시장실', role: '참석',
    summary: '지회 회원들이 의정부시장과 만나 발달장애인과 가족이 위기 상황에서 겪는 어려움을 논의했습니다.',
    body: '간담회에서는 지역 발달장애인의 생활 실태를 파악하고 기관 간에 정보를 공유하는 방안이 다뤄졌습니다. 챌린지센터 구상과 지회 등 관련 단체와의 정기적인 만남도 논의 주제에 올랐습니다.',
    sources: [
      { label: '아시아타임즈 · 2023년 2월 22일 간담회 보도', url: 'https://www.asiatime.co.kr/article/20230222500149' },
      { label: '뉴시스 · 2023년 2월 21일 의정부시 일정과 장소', url: 'https://mobile.newsis.com/view/NISX20230220_0002198593' },
    ],
  },
  {
    area: 'activities', id: '2018-city-hall-sitin', field: 'advocacy', title: '발달장애인 평생교육센터 설치를 요구한 시청 농성 마무리',
    date: '2018.10.12', place: '의정부시청', role: '농성 참여',
    summary: '새누리장애인부모연대 의정부시지부가 평생교육센터 설치를 요구하며 이어 온 농성을 마쳤습니다.',
    body: '부모들은 의정부에 발달장애인 평생교육센터를 마련해 달라고 요구했습니다. 의정부시의회 회의록에 기록된 시청 농성 기간은 9월 12일부터 10월 12일까지 31일입니다.',
    sources: [
      { label: '한북신문 · 시청 농성 마무리 보도', url: 'https://hbnews.kr/news/articleView.html?idxno=16121' },
      { label: '의정부시의회 · 제290회 자치행정위원회 회의록', url: 'https://ujbcl.go.kr/cms/mntsViewer.do?mntsId=3992' },
    ],
  },
  {
    area: 'activities', id: '2018-learning-center-meeting', field: 'advocacy', title: '의정부 발달장애인 평생교육센터 설치 간담회',
    date: '2018.10.11', place: '경기도의회 의정부상담소', role: '대표 참석',
    summary: '당시 새누리장애인부모연대 의정부시지부 회장이 의정부 지역의 평생교육센터 설치 문제를 논의했습니다.',
    body: '의정부시지부와 전국장애인부모연대가 이영봉 경기도의원을 만났습니다. 참석자들은 부모들이 시청 농성에서 요구한 평생교육센터를 지역에 마련할 방안을 논의했습니다.',
    sources: [{ label: '경기도의회 · 평생교육센터 설치 간담회 보도자료', url: 'https://www.ggc.go.kr/site/proom/xb/lwmkr/lawmakerpressrelease/230569' }],
  },
  {
    area: 'activities', id: '2018-assembly-policy-meeting', field: 'advocacy', title: '국회 의원회관 발달장애인 정책 간담회',
    date: '2018.10.10', place: '국회 의원회관 제1간담회장', role: '정책 제안',
    summary: '새누리장애인부모연대 의정부시지부가 경기도의회 보건복지위원들에게 발달장애인 정책을 제안했습니다.',
    body: '의정부시지부와 전국장애인부모연대 경기지부가 간담회에 참석했습니다. 부모들은 발달장애인의 낮 시간 활동과 평생교육, 일자리를 정책 과제로 제시했습니다.',
    sources: [
      { label: '한북신문 · 국회 간담회 참석 단체와 정책 제안', url: 'https://hbnews.kr/news/articleView.html?idxno=16114' },
      { label: '아시아타임즈 · 경기도의회 보건복지위원회 간담회 보도', url: 'https://www.asiatime.co.kr/article/20181011280881' },
    ],
  },
  {
    area: 'activities', id: '2018-local-policy-meeting', field: 'advocacy', title: '경기도의회 의정부상담소 발달장애인 정책 제안',
    date: '2018.07.31', place: '경기도의회 의정부상담소', role: '정책 제안',
    summary: '새누리장애인부모연대 의정부시지부가 최경자·이영봉 경기도의원에게 지역 부모들의 요구를 전했습니다.',
    body: '부모들이 제안한 내용에는 발달장애인 평생교육센터 설치, 공공 일자리와 낮 시간 활동이 포함됐습니다.',
    sources: [{ label: '경기도의회 · 의정부상담소 정책 제안 간담회 보도자료', url: 'https://m.ggc.go.kr/site/main/xb/lwmkr/lawmakerpressrelease/230188' }],
  },
];

export const activities = activityRecords.sort((a, b) => b.date.localeCompare(a.date));
export const activityArchive = [...new Set(activities.map(entry => entry.date.slice(0, 4)))].map(year => ({
  year,
  entries: activities.filter(entry => entry.date.startsWith(year)),
}));

const localCenter = '의정부시발달장애인평생교육지원센터';
export const notices: Notice[] = [
  {
    area: 'news', id: '2026-care-recruitment', title: '최중증 발달장애인 통합돌봄 사회복지사 채용 공고',
    category: '지회 공지', publisher: '경기장애인부모연대 의정부시지회', date: '2026.12.01',
    summary: '의정부시지회가 고용24에 등록한 통합돌봄서비스 종사자 채용 공고입니다.',
    body: '공고에 기재된 업무는 서비스 이용 중 당사자 지원, 프로그램 준비와 진행, 이용인·보호자 상담입니다. 자격 요건, 접수 가능 여부와 제출 방법은 고용24의 해당 공고에서 확인하세요.',
    sources: [{ label: '고용24 · 지회 채용 공고', url: 'https://www.work24.go.kr/wk/a/b/1500/empDetailAuthView.do?infoTypeCd=VALIDATION&infoTypeGroup=tb_workinfoworknet&wantedAuthNo=K180112612010029' }],
  },
  {
    area: 'news', id: '2026-learning-center-move', title: '의정부시발달장애인평생교육지원센터 이전 안내',
    category: '지역기관 안내', publisher: localCenter, date: '2026.07.13',
    summary: '센터가 이전 날짜와 새 방문 장소를 공지했습니다.',
    body: '센터가 안내한 이전일은 2026년 7월 22일입니다. 새 장소는 의정부시 의정로 165, 옛 평생학습원 1층입니다. 센터 방문에 관한 문의처는 이전 공지에서 확인할 수 있습니다.',
    sources: [{ label: '센터 공지 · 이전 장소와 연락처', url: 'https://urp.or.kr/pages/community/notice/399' }],
  },
  {
    area: 'news', id: '2026-club-call', title: '발달장애인 동아리 활성화 지원사업 모집',
    category: '지역기관 안내', publisher: localCenter, date: '2026.04.29',
    period: '접수 마감 · 2026년 5월 8일 18시',
    summary: '의정부도시교육재단이 지역 성인 발달장애인 동아리와 자조모임을 대상으로 낸 공고입니다.',
    body: '의정부에 거주하거나 의정부에서 일하는 성인 발달장애인의 동아리를 대상으로, 4월 27일부터 5월 8일까지 신청을 받았습니다. 당시 공모 목적, 모집 대상과 서식은 센터 게시물에 남아 있습니다.',
    sources: [{ label: '센터 공지 · 2026년 공고문과 당시 서식', url: 'https://urp.or.kr/pages/community/notice/394' }],
  },
];

const central = '중앙발달장애인지원센터';
const education = '의정부교육지원청';
const city = '의정부시';
const region = '경기도발달장애인지원센터';
const checked = '2026.12.06';
const parentProgram = { label: '중앙센터 · 부모교육지원사업', url: 'https://www.broso.or.kr/contents.do?menuId=0504000000' };
const regionalPrograms = { label: '경기지역센터 · 2026년 부모교육 수행기관 선정 결과', url: 'https://www.broso.or.kr/gyeonggi/hp/bbs/ViewCmpPosNttCnDtl.do?bbsId=23&bbsTyCd=02&cnterCd=01000001&nttId=8329&othbcAt=Y' };
const regionalDirectory = { label: '경기지역센터 · 업무별 담당 연락처', url: 'https://www.broso.or.kr/gyeonggi/contents.do?menuId=0403000000' };
const schoolDirectory = { label: '의정부교육지원청 · 특수교육지원센터 담당 업무와 전화번호', url: 'https://www.goeujb.kr/goeujb/cm/cntnts/cntntsView.do?cntntsId=1409&mi=7095' };
const schoolPrograms = { label: '의정부교육지원청 · 특수교육지원센터 사업 안내', url: 'https://www.goeujb.kr/goeujb/cm/cntnts/cntntsView.do?cntntsId=1382&mi=7050' };
const cityPrograms = { label: '의정부시 · 발달장애인 지원 사업 및 제공기관', url: 'https://ui4u.go.kr/depart/contents.do?mId=0905040300' };
const cityDirectory = { label: '의정부시청 · 장애인복지과 담당 업무와 전화번호', url: 'https://www.ui4u.go.kr/portal/contents.do?mId=0505051000' };
const activityContact = { name: '의정부시청 장애인지원팀 · 활동서비스', phone: '031-828-4763' };

export const learningMaterials: LearningMaterial[] = [
  {
    area: 'support', id: 'infant-class', topic: '취학 전 교육', stage: '영유아기', publisher: education, checked,
    title: '세 돌 전, 의정부 영아학급은 어떻게 알아볼까요?',
    summary: '영아학급의 상담 창구와 선정·배치 절차를 살펴보세요.',
    body: '의정부특수교육지원센터는 의정부에 거주하는 만 3세 미만 장애영아를 대상으로 영아학급을 안내합니다. 해당 연도의 선정·배치 계획에 따라 참여 여부가 정해집니다.',
    question: '아이의 생년월일을 기준으로 어느 학년도에 상담하면 될까요? 첫 상담에 필요한 자료와 접수 시기도 알고 싶어요.',
    contact: { name: '의정부특수교육지원센터 · 영아학급', phone: '070-4414-3015' },
    sources: [schoolPrograms, schoolDirectory],
  },
  {
    area: 'support', id: 'early-rehabilitation', topic: '발달재활', stage: '영유아기', publisher: city, checked,
    title: '발달재활서비스를 알아볼 때 어떤 서류부터 확인할까요?',
    summary: '의뢰서와 검사자료를 준비하기 전에 자녀의 나이와 등록 상태에 맞는 서류를 확인하세요.',
    body: '시 안내에는 만 18세 미만 장애아동의 장애 유형과 소득 기준이 나와 있습니다. 만 9세 미만 아동은 전문의 의뢰서와 검사자료로 장애등록을 대신할 수 있는 조건도 안내합니다. 신청 창구는 거주지 동 주민센터입니다.',
    question: '아이가 가지고 있는 검사결과서를 사용할 수 있나요? 의뢰서 양식과 추가로 필요한 자료를 어디서 확인할까요?',
    contact: { name: '의정부시청 장애인지원팀 · 장애아동가족지원', phone: '031-828-4762' },
    sources: [{ label: '의정부시 · 장애아동가족지원 사업', url: 'https://ui4u.go.kr/depart/contents.do?mId=0905040000' }, cityDirectory],
  },
  {
    area: 'support', id: 'early-parent-learning', topic: '부모교육', stage: '영유아기', publisher: central, checked,
    title: '어린 자녀를 키우는 부모교육은 어디서 찾을까요?',
    summary: '영유아기 부모교육의 주제와 경기도에서 교육을 여는 기관을 찾아보세요.',
    body: '중앙센터의 사업 안내에서 영유아기 과정을 살펴보세요. 경기도의 수행기관 선정 결과는 교육을 맡은 기관을 알려 줍니다. 실제 신청 기간과 교육 장소는 그 기관의 회차별 모집 공고에서 확인해야 합니다.',
    question: '의정부에서 참여할 수 있는 다음 교육은 어디에서 열리나요? 자녀와 함께 참여하는 과정도 있나요?',
    contact: { name: '경기도발달장애인지원센터 · 영유아기 부모교육', phone: '070-5089-2233' },
    sources: [parentProgram, regionalPrograms, regionalDirectory],
  },
  {
    area: 'support', id: 'school-transitions', topic: '입학·진학', stage: '학령기', publisher: '국립특수교육원', checked,
    title: '초등학교 입학을 앞두고 무엇부터 읽을까요?',
    summary: '온맘 이음교육 매뉴얼로 입학을 준비하고, 의정부의 초등 특수교육 선정·배치 일정을 확인하세요.',
    body: '매뉴얼은 초등학교 입학부터 성인기까지 학교 단계가 바뀔 때 참고할 내용을 담고 있습니다. 의정부에서 처음 특수교육대상자 선정을 알아보거나 입학 배치를 준비할 때는 교육지원청 초등 담당자와 해당 학년도의 절차를 확인하세요.',
    question: '내년에 초등학교에 들어갑니다. 진단평가를 의뢰하는 시기와 보호자가 준비할 서류는 무엇인가요?',
    contact: { name: '의정부특수교육지원센터 · 초등 선정·배치', phone: '070-4152-5920' },
    sources: [{ label: '국립특수교육원 온맘 · 이음교육 매뉴얼', url: 'https://www.nise.go.kr/onmam/front/M0000066/board/view.do?pstSn=2019' }, schoolPrograms, schoolDirectory],
  },
  {
    area: 'support', id: 'after-school', topic: '방과후활동', stage: '학령기', publisher: city, checked,
    title: '수업이 끝난 뒤 참여할 활동은 어디서 알아볼까요?',
    summary: '청소년 발달장애학생 방과후활동서비스의 재학 요건, 신청 창구, 의정부 제공기관을 살펴보세요.',
    body: '의정부시는 만 6세 이상 18세 미만 등록 지적·자폐성 장애학생의 재학 요건과 신청 방법을 안내합니다. 거주지 동 주민센터에서 자녀의 상황에 맞는 요건을 확인하고, 희망하는 제공기관에는 학교가 끝나는 시간에 맞는 활동과 대기 여부를 물어보세요.',
    question: '자녀의 나이와 재학 과정이 신청 기준에 맞나요? 하교 시간에 맞는 기관의 연락처도 알 수 있을까요?',
    contact: activityContact, sources: [cityPrograms, cityDirectory],
  },
  {
    area: 'support', id: 'student-career', topic: '진로·직업', stage: '청소년·전환기', publisher: education, checked,
    title: '학교에 다니는 동안 어떤 직업을 경험해 볼 수 있을까요?',
    summary: '특수교육대상학생의 진로·직업교육을 학교와 교육지원청에 문의할 때 참고할 내용입니다.',
    body: '의정부특수교육지원센터 업무에는 특수교육대상학생의 진로·직업교육이 있습니다. 자녀가 해 보고 싶은 일이나 좋아하는 활동을 함께 정리한 뒤, 학교 담당 교사에게 해당 학년에서 알아볼 체험과 신청 경로를 물어보세요.',
    question: '아이가 관심 있는 직무를 경험할 과정이 이번 학기에 있나요? 학교를 통해 신청하는지, 보호자가 따로 상담해야 하는지 궁금해요.',
    contact: { name: '의정부특수교육지원센터 · 진로·직업교육', phone: '070-4916-0394' },
    sources: [schoolPrograms, schoolDirectory],
  },
  {
    area: 'support', id: 'transition-parent-learning', topic: '부모교육', stage: '청소년·전환기', publisher: central, checked,
    title: '졸업 뒤의 일과 자립을 다루는 부모교육이 있나요?',
    summary: '만 12~18세 자녀의 취업 준비와 자립을 다루는 성인전환기 부모교육 안내입니다.',
    body: '중앙센터는 성인전환기 교육의 주제로 취업 준비와 자립을 소개합니다. 자녀가 원하는 졸업 후 생활을 함께 이야기해 보고, 경기도 수행기관의 회차별 공고에서 진로상담·코칭 내용과 참여 조건을 확인하세요.',
    question: '의정부 거주 가족이 문의할 수행기관은 어디인가요? 부모만 듣는 과정인지 자녀가 함께 참여하는지도 알고 싶어요.',
    contact: { name: '경기도발달장애인지원센터 · 대표전화', phone: '031-548-1393' },
    sources: [parentProgram, regionalPrograms, regionalDirectory],
  },
  {
    area: 'support', id: 'adult-day-activities', topic: '낮 활동', stage: '성인기', publisher: city, checked,
    title: '졸업 후 평일 낮을 보낼 곳은 어디서 알아볼까요?',
    summary: '만 18세 이후의 주간활동을 알아볼 때 신청 절차와 의정부 제공기관 목록을 함께 살펴보세요.',
    body: '시청 원문에서 주간활동서비스 항목을 열면 참여형·창의형 활동과 의정부 제공기관 목록을 볼 수 있습니다. 거주지 동 주민센터에는 자녀의 재학·근로 상황이나 현재 이용 중인 서비스가 신청에 어떤 영향을 주는지 확인하세요.',
    question: '졸업 예정일을 기준으로 언제 상담하면 될까요? 희망하는 요일의 프로그램과 대기 여부는 어느 기관에서 확인하나요?',
    contact: activityContact, sources: [cityPrograms, { label: '중앙센터 · 주간활동서비스 절차', url: 'https://www.broso.or.kr/contents.do?menuId=0502000000' }, cityDirectory],
  },
  {
    area: 'support', id: 'personal-plan', topic: '자립 준비', stage: '성인기', publisher: region, checked,
    title: '자녀가 원하는 생활을 개인별지원계획에 어떻게 담을까요?',
    summary: '일·여가·생활에서 당사자가 원하는 일을 정리하고 지역센터 상담 절차를 살펴보세요.',
    body: '개인별지원계획은 발달장애인에게 어떤 지원이 필요한지 당사자와 함께 계획하는 절차입니다. 경기지역센터는 주민센터 또는 지역센터 신청, 상담, 계획 회의와 시·군 심사를 안내합니다. 의정부 담당자에게 첫 상담 방법을 문의할 수 있습니다.',
    question: '자녀가 원하는 생활을 글이나 그림으로 정리해 가져가도 될까요? 첫 상담에 누가 함께할 수 있나요?',
    contact: { name: '경기도발달장애인지원센터 · 의정부 개인별지원계획', phone: '070-5089-2002' },
    sources: [{ label: '경기지역센터 · 개인별지원계획 신청과 상담', url: 'https://www.broso.or.kr/gyeonggi/contents.do?menuId=0501000000' }, regionalDirectory],
  },
  {
    area: 'support', id: 'local-family-counsel', topic: '가족 상담', stage: '가족지원', publisher: city, checked,
    title: '의정부에서 가족의 돌봄 고민을 어디에 이야기할까요?',
    summary: '의정부시장애인가족지원센터는 장애인 가족 상담과 지역 복지서비스 정보를 안내합니다.',
    body: '자녀의 나이와 관계없이 가족이 생활에서 겪는 어려움을 말하고, 어떤 기관에 문의하면 좋을지 상담할 수 있는 창구입니다. 센터에 연락해 상담 예약 방법과 가족이 함께 참여할 수 있는지 확인하세요.',
    question: '돌봄을 나누고 싶은데 무엇부터 알아보면 좋을까요? 의정부에서 우리 가족이 문의할 기관도 안내받고 싶어요.',
    contact: { name: '의정부시장애인가족지원센터 · 전화상담', phone: '031-848-8980' },
    sources: [{ label: '의정부시 · 장애인가족지원센터 운영 안내', url: 'https://ui4u.go.kr/depart/contents.do?mId=0905060400' }, { label: '의정부시장애인가족지원센터 · 상담 및 프로그램', url: 'https://www.ujbfamily.or.kr/' }],
  },
  {
    area: 'support', id: 'family-rest', topic: '가족 휴식', stage: '가족지원', publisher: central, checked,
    title: '가족휴식지원사업의 모집은 어디에서 확인하나요?',
    summary: '가족이 함께 쉬는 프로그램의 모집 기관과 참여자 선정 절차를 알아보세요.',
    body: '중앙센터 안내에는 여행과 돌봄 등 사업 내용과 참여자 선정 절차가 있습니다. 지역 수행기관이 모집하므로 가족 구성원 중 누가 함께할 수 있는지, 일정과 비용은 어떻게 되는지 해당 회차의 안내문을 확인하세요.',
    question: '의정부에 사는 가족은 어느 기관의 모집 공고를 보면 되나요? 동행 가족의 범위와 현장 돌봄 방식도 궁금해요.',
    contact: { name: '경기도발달장애인지원센터 · 가족휴식지원', phone: '031-548-1387' },
    sources: [{ label: '중앙센터 · 가족휴식지원사업 안내', url: 'https://www.broso.or.kr/contents.do?menuId=0510000000' }, regionalDirectory],
  },
];

export function getContent(area: ContentArea): Content[] {
  return { activities, news: notices, support: learningMaterials }[area];
}
