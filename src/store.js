import { create } from 'zustand'

const defaultMemories = [
  {
    id: 1,
    title: "Our First Date",
    date: "2023-02-14",
    note: "The night everything began. I knew you were the one.",
    position: [3, 2, -5],
    isMilestone: true,
  },
  {
    id: 2,
    title: "First Kiss",
    date: "2023-02-28",
    note: "Under the stars, our lips met for the first time.",
    position: [-4, 3, -8],
    isMilestone: true,
  },
  {
    id: 3,
    title: "Beach Trip",
    date: "2023-06-15",
    note: "Sun, sand, and endless laughter with you.",
    position: [5, -2, -10],
    isMilestone: false,
  },
  {
    id: 4,
    title: "Anniversary",
    date: "2024-02-14",
    note: "One year of pure love and happiness.",
    position: [-2, -3, -6],
    isMilestone: true,
  },
  {
    id: 5,
    title: "Coffee Mornings",
    date: "2023-04-10",
    note: "Every morning with you feels like a dream.",
    position: [0, 4, -7],
    isMilestone: false,
  },
]

const reasonsILoveYou = [
  "Your smile lights up my universe",
  "The way you laugh at my terrible jokes",
  "How you always know when I need a hug",
  "Your kindness to everyone you meet",
  "The sparkle in your eyes when you're happy",
  "How you make every moment feel special",
  "Your passion for the things you love",
  "The warmth of your embrace",
  "How you challenge me to be better",
  "Your beautiful soul",
]

export const useStore = create((set, get) => ({
  memories: defaultMemories,
  shootingStar: null,
  
  addMemory: (memory) => set((state) => ({
    memories: [...state.memories, { ...memory, id: Date.now() }]
  })),
  
  triggerShootingStar: () => {
    const reason = reasonsILoveYou[Math.floor(Math.random() * reasonsILoveYou.length)]
    set({ shootingStar: { id: Date.now(), text: reason } })
    setTimeout(() => set({ shootingStar: null }), 4000)
  },
  
  getDaysTogether: () => {
    const startDate = new Date('2023-02-14')
    const today = new Date()
    return Math.floor((today - startDate) / (1000 * 60 * 60 * 24))
  },
}))
