export const branch = {
  name: '사단법인 경기장애인부모연대 의정부시지회',
  phone: '031-851-3545',
  telephone: 'tel:0318513545',
  directory: 'https://ui4u.go.kr/depart/contents.do?mId=0905040300',
  daytimePhone: '070-7537-0588',
  facilityAddress: '경기도 의정부시 효자로 10, 송산프라자 604~605호·306호',
};

export const milestones = [
  {
    date: '2012-10-20', when: '2012.10.20', title: '시청 북카페 아름드리 위탁 운영',
    description: '새누리장애인부모연대 의정부지회가 의정부시청 문향재의 북카페 운영을 맡았습니다. 시의회에 보고된 위탁 기간은 2015년 10월 19일까지입니다.',
    source: '의정부시의회 행정사무감사 회의록', url: 'https://ujbcl.go.kr/cms/mntsViewer.do?mntsId=3502',
  },
  {
    date: '2021', when: '2021', title: '발달장애인 주간활동서비스 시작',
    description: '지회가 의정부 발달장애인 주간활동 서비스센터에서 주간활동 사업을 시작했습니다. 그해 3월 활동을 보조할 자원봉사자를 모집했습니다.',
    source: '신한대학교에 게시된 지회 모집 안내', url: 'https://www.shinhan.ac.kr/bbs/kr/197/81905/artclView.do',
  },
];

interface Guide {
  title: string;
  eyebrow: string;
  description: string;
  sections: { id: string; title: string; text: string; link?: { label: string; to: string } }[];
}

export const guides: Record<'about' | 'participate', Guide> = {
  about: {
    title: '지회 소개', eyebrow: '의정부시지회',
    description: '의정부에서 발달장애인 자녀를 둔 부모들이 함께하는 단체입니다.',
    sections: [
      { id: 'introduction', title: branch.name, text: '의정부시지회는 장애인과 비장애인이 함께하는 징검다리 축제를 열고, 발달장애인 가족의 생활과 지역의 지원 환경에 대해 의정부시와 의견을 나눠 왔습니다.', link: { label: '지회 활동 기록 보기', to: '/activities' } },
      { id: 'values', title: '지역에서 함께하는 삶', text: '징검다리 축제에서는 장애인과 비장애인이 짝을 이뤄 같은 체험에 참여합니다. 발달장애인을 가까운 이웃으로 만날 기회를 만드는 지회의 활동입니다.', link: { label: '징검다리 축제 기록 읽기', to: '/activities/2026-stepping-stones' } },
      { id: 'history', title: '연혁', text: '지회가 지역에서 맡아 온 주요 사업입니다.', link: { label: '행사·간담회 활동 기록 보기', to: '/activities/list' } },
      { id: 'organization', title: '조직', text: '전국장애인부모연대와 경기장애인부모연대, 의정부시지회의 소속 관계입니다.' },
      { id: 'contact', title: '연락처', text: '의정부시청이 제공기관 현황에 공개한 지회 연락처입니다.' },
      { id: 'directions', title: '방문 안내', text: '아래는 의정부시청에 등록된 지회 서비스 제공 장소입니다. 방문 목적에 맞는 장소와 시간은 지회에 먼저 확인해 주세요.' },
    ],
  },
  participate: {
    title: '후원·회원 안내', eyebrow: '의정부시지회',
    description: '회원 가입과 후원에 관한 문의는 의정부시지회에서 안내받으실 수 있습니다.',
    sections: [
      { id: 'membership', title: '회원 가입 문의', text: '회원으로 함께하고 싶다면 지회에 가입 절차와 회비를 문의해 주세요.' },
      { id: 'donation', title: '후원 문의', text: '후원을 고려하고 계신다면 지회에 후원 방법과 기부금 영수증 발급 여부를 확인해 주세요.' },
    ],
  },
};
