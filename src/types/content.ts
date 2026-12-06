export type ContentArea = 'activities' | 'news' | 'support';
export type LifeStage = '영유아기' | '학령기' | '청소년·전환기' | '성인기' | '가족지원';

interface Article {
  id: string;
  title: string;
  summary: string;
  body: string;
  sources: { label: string; url: string }[];
}

export interface Activity extends Article {
  area: 'activities';
  field: 'culture' | 'community' | 'advocacy';
  date: string;
  place: string;
  role: string;
  image?: { src: string; alt: string };
}
export interface Notice extends Article {
  area: 'news';
  date: string;
  category: '지회 공지' | '지역기관 안내';
  publisher: string;
  period?: string;
}
export interface LearningMaterial extends Article {
  topic: string;
  area: 'support';
  stage: LifeStage;
  publisher: string;
  checked: string;
  question: string;
  contact: { name: string; phone: string };
}
export type Content = Activity | Notice | LearningMaterial;
