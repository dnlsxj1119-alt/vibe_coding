export interface Project {
  id: string;
  title: string;
  description: string;
  duration: string;
  link: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "news-study",
    title: "신문 스터디 앱",
    description: "스터디원이 기사를 업로드하고 댓글을 작성하며 발표 자료를 관리할 수 있는 웹앱",
    duration: "약 1.5시간",
    link: "https://study-log-news-study-gi28.vercel.app/",
    tags: ["협업", "게시판", "스터디 관리"]
  },
  {
    id: "habit-tracker",
    title: "습관 관리 앱",
    description: "운동, 공부, 독서 등 개인 루틴을 기록하고 완료율을 확인할 수 있는 웹앱",
    duration: "약 2시간",
    link: "https://habit-tracker-home-habit-tracker-to.vercel.app/",
    tags: ["개인 루틴", "대시보드", "통계"]
  },
  {
    id: "semiconductor-helper",
    title: "반도체 스터디 도우미",
    description: "반도체 개념을 정리하고 공부 내용을 빠르게 찾아볼 수 있는 학습 보조 웹앱",
    duration: "약 1시간",
    link: "https://semi-mate.vercel.app/",
    tags: ["지식 검색", "학습 가이드", "초고속 제작"]
  }
];
