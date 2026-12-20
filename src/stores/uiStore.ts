// src/stores/uiStore.ts
'use client';
import { create } from 'zustand';

interface UiState {
  isNavbarVisible: boolean;
  setNavbarVisible: (isVisible: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  isNavbarVisible: true,
  setNavbarVisible: (isVisible) => set({ isNavbarVisible: isVisible }),
}));