export type Phase =
  | "intro"
  | "typing"
  | "waiting"
  | "countdown"
  | "explosion"
  | "missions";

export interface MissionFileProps {
  fileId: string;
  name: string;
  classification: string;
  title: string;
  subtitle: string;
  briefing: React.ReactNode;
  stampText: string;
  stampRotation: number;
  delay: number;
  onClick: () => void;
}

export type StoryNodeId = string;

export interface Choice {
  id: string;
  text: string;
  nextNodeId: StoryNodeId;
}
export interface StoryNode {
  id: StoryNodeId;
  text: string;
  choices?: Choice[];
  isEnd?: boolean;
}

export interface HistoryItem {
  type: "text" | "choice" | "system";
  content: string;
}
