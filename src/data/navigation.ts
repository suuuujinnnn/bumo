import type { ContentArea, LifeStage } from '../types/content';

export const lifeStages: LifeStage[] = ['영유아기', '학령기', '청소년·전환기', '성인기', '가족지원'];
export const areaInfo = {
  activities: { title: '활동 기록', description: '의정부시지회가 주관하거나 참여한 행사와 모임을 행사일 순으로 모았습니다.' },
  news: { title: '공지', description: '의정부시지회의 공고와 지역기관에서 전하는 소식입니다.' },
  support: { title: '가족 길잡이', description: '입학 준비부터 졸업 후 생활과 가족 휴식까지, 자녀의 성장 시기와 가족의 관심사에 맞는 자료를 찾아보세요.' },
} satisfies Record<ContentArea, { title: string; description: string }>;

export function stageLink(stage: LifeStage) {
  return `/support?stage=${encodeURIComponent(stage)}`;
}

export const navigation = [
  { label: '지회 소개', to: '/about' },
  { label: areaInfo.activities.title, to: '/activities' },
  { label: areaInfo.news.title, to: '/news' },
  { label: areaInfo.support.title, to: '/support' },
];
