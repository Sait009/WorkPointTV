// Types for Workpoint TV Clone App

export interface Program {
  id: string;
  title: string;
  thumbnail: string;
  ranking?: number;
  airTime?: string;
  airDay?: string;
  isLive?: boolean;
  duration?: string;
  episode?: string;
}

export interface VideoContent {
  id: string;
  title: string;
  thumbnail: string;
  hasPlayButton?: boolean;
  category?: string;
}

export interface MusicVideo {
  id: string;
  title: string;
  artist: string;
  thumbnail: string;
}

export interface NewsItem {
  id: string;
  title: string;
  thumbnail: string;
  date?: string;
}

export interface LiveProgram {
  id: string;
  title: string;
  thumbnail: string;
  startTime: string;
  endTime: string;
  isLive: boolean;
}

export interface Section<T> {
  title: string;
  items: T[];
  showSeeMore?: boolean;
  backgroundColor?: string;
}

export type RootStackParamList = {
  Main: undefined;
  Top10Detail: undefined;
  ProgramDetail: { programId: string };
  Search: undefined;
};

export type BottomTabParamList = {
  LiveTV: undefined;
  Highlights: undefined;
  Replay: undefined;
  News: undefined;
  Schedule: undefined;
};
