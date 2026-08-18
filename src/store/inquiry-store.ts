import { create } from 'zustand'

interface InquiryPrefillState {
  reason: string
  setReason: (reason: string) => void
}

export const useInquiryPrefillStore = create<InquiryPrefillState>((set) => ({
  reason: '',
  setReason: (reason) => set({ reason })
}))
