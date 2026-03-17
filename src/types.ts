export type MBTIDimension = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    dimension: MBTIDimension;
  }[];
}

export interface RunnerType {
  type: string;
  title: string;
  description: string;
  advice: string;
}
