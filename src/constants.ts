import { Question, RunnerType } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "你更喜歡哪種跑步方式？",
    options: [
      { text: "獨自一人，享受安靜的時光", dimension: 'I' },
      { text: "參加跑團或與朋友一起跑，更有動力", dimension: 'E' }
    ]
  },
  {
    id: 2,
    text: "跑完步後，你的社交能量通常是？",
    options: [
      { text: "感到充實，想找人分享今天的跑步心得", dimension: 'E' },
      { text: "感到疲憊，需要獨自休息來恢復能量", dimension: 'I' }
    ]
  },
  {
    id: 3,
    text: "跑步時，你通常在想什麼？",
    options: [
      { text: "專注於當下的呼吸、配速與身體感受", dimension: 'S' },
      { text: "天馬行空地思考人生、工作或未來的計畫", dimension: 'N' }
    ]
  },
  {
    id: 4,
    text: "對於跑步路線，你的偏好是？",
    options: [
      { text: "喜歡熟悉的路線，這讓我感到安全與穩定", dimension: 'S' },
      { text: "喜歡探索新路徑，即使可能會迷路也很有趣", dimension: 'N' }
    ]
  },
  {
    id: 5,
    text: "在評估跑步表現時，你更看重？",
    options: [
      { text: "科學數據（心率、步頻、配速等）", dimension: 'T' },
      { text: "當下的心情與跑步帶來的成就感", dimension: 'F' }
    ]
  },
  {
    id: 6,
    text: "當朋友跑步受傷時，你的第一反應是？",
    options: [
      { text: "分析受傷原因並給予專業的復健建議", dimension: 'T' },
      { text: "感同身受地安慰對方，並給予情感支持", dimension: 'F' }
    ]
  },
  {
    id: 7,
    text: "你如何執行你的訓練計畫？",
    options: [
      { text: "嚴格遵守課表，不輕易更改", dimension: 'J' },
      { text: "隨性而跑，根據當天狀態靈活調整", dimension: 'P' }
    ]
  },
  {
    id: 8,
    text: "比賽前，你通常會？",
    options: [
      { text: "提前準備好所有裝備，並規劃好補給策略", dimension: 'J' },
      { text: "臨出發前才收拾裝備，相信直覺應對比賽", dimension: 'P' }
    ]
  }
];

export const RUNNER_TYPES: Record<string, RunnerType> = {
  "ESTJ": {
    title: "鋼鐵執行官",
    type: "ESTJ",
    description: "你是極度自律的跑者，對數據和計畫有著近乎偏執的堅持。",
    advice: "建議偶爾放下手錶，單純享受跑步的快樂，避免過度訓練。"
  },
  "ISTJ": {
    title: "穩健守護者",
    type: "ISTJ",
    description: "你追求穩定與規律，是跑團中最可靠的配速員。",
    advice: "嘗試加入一些變速跑或新路線，為訓練增添一點趣味。"
  },
  "ESFJ": {
    title: "熱血應援團",
    type: "ESFJ",
    description: "跑步對你來說是社交，你享受與人連結的每一刻。",
    advice: "在團練之餘，也安排一些個人訓練，提升自己的核心實力。"
  },
  "ISFJ": {
    title: "溫柔陪跑員",
    type: "ISFJ",
    description: "你安靜而堅韌，總是默默支持著身邊的夥伴。",
    advice: "勇敢設定一個挑戰目標，你會發現自己比想像中更強大。"
  },
  "ESTP": {
    title: "極速冒險家",
    type: "ESTP",
    description: "你熱愛競爭與刺激，越是艱難的賽道越能激發你的鬥志。",
    advice: "注意長期的體能規劃，不要只追求短期的爆發。"
  },
  "ISTP": {
    title: "冷靜分析師",
    type: "ISTP",
    description: "你擅長研究裝備與技術，總能用最有效率的方式跑步。",
    advice: "多與其他跑者交流心得，或許能發現更多技術外的樂趣。"
  },
  "ESFP": {
    title: "賽道表演者",
    type: "ESFP",
    description: "你是賽道上的焦點，跑步對你來說是一場華麗的派對。",
    advice: "在享受歡樂的同時，也要注意基礎耐力的累積。"
  },
  "ISFP": {
    title: "藝術跑者",
    type: "ISFP",
    description: "你追求跑步時的美感與和諧，享受大自然帶來的靈感。",
    advice: "可以嘗試參加一些越野賽，與自然有更深層的連結。"
  },
  "ENTJ": {
    title: "賽道統帥",
    type: "ENTJ",
    description: "你天生具有領導力，總是能帶領大家突破極限。",
    advice: "學會傾聽身體的聲音，休息也是訓練中重要的一環。"
  },
  "INTJ": {
    title: "策略大師",
    type: "INTJ",
    description: "你將跑步視為一種自我修煉，對訓練有著長遠且深刻的見解。",
    advice: "偶爾參與社交跑，與不同背景的跑者交流，能開拓視野。"
  },
  "ENFJ": {
    title: "精神領袖",
    type: "ENFJ",
    description: "你充滿感染力，能激勵身邊的人一起愛上跑步。",
    advice: "在照顧他人的同時，別忘了關注自己的訓練進度。"
  },
  "INFJ": {
    title: "直覺跑者",
    type: "INFJ",
    description: "你跑步是為了尋找內心的平靜，對跑步有著獨特的哲學思考。",
    advice: "將你的跑步感悟寫下來，這會成為你最寶貴的財富。"
  },
  "ENTP": {
    title: "創意發明家",
    type: "ENTP",
    description: "你討厭枯燥的訓練，總是在嘗試各種新奇的跑步方式。",
    advice: "尋找一個能讓你持續保持興趣的長遠目標，避免三分鐘熱度。"
  },
  "INTP": {
    title: "邏輯跑者",
    type: "INTP",
    description: "你喜歡鑽研跑步背後的科學原理，不斷優化自己的動作。",
    advice: "實踐勝於理論，多去戶外跑跑，感受真實的風與路。"
  },
  "ENFP": {
    title: "自由之魂",
    type: "ENFP",
    description: "你熱愛自由，跑步是你探索世界與自我的方式。",
    advice: "適度的規律性能幫助你跑得更遠，嘗試建立一些小習慣。"
  },
  "INFP": {
    title: "靈魂跑者",
    type: "INFP",
    description: "你跑步是為了與靈魂對話，享受那份孤獨與純粹。",
    advice: "找一兩個志同道合的朋友偶爾共跑，分享彼此的內心世界。"
  }
};
