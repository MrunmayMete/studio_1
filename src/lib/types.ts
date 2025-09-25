
export type UserRole = "student" | "teacher";

export interface User {
  id: string;
  name: string;
  school: string;
  ecoPoints: number;
  role: UserRole;
  avatarUrl: string;
}

export interface Student extends User {
  role: "student";
  rollNumber: string;
  class: string;
  timeline: TimelinePost[];
  badges: string[];
  streak: number;
}

export interface Teacher extends User {
  role: "teacher";
  teacherId: string;
}

export interface TimelinePost {
  id: string;
  imageUrl: string;
  imageHint: string;
  caption: string;
  date: string;
  taskType: string;
}

export interface EcoTask {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  taskType: "Tree Plantation" | "Report Leaky Tap" | "Report Garbage";
  imageUrl: string;
  imageHint: string;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
}

export type QuizInput = {
  topic: string;
  count: number;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
};

export type Quiz = {
  topic: string;
  questions: QuizQuestion[];
};

export type ArticleInput = {
  topic: string;
};

export type ArticleParagraph = {
  paragraph: string;
  questions: QuizQuestion[];
};

export type Article = {
  title: string;
  paragraphs: ArticleParagraph[];
};
