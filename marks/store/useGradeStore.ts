import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface TeacherAccount {
  username: string;
  password: string;
  teacherName?: string;
}

interface GradeStore {
  // Platform selection
  selectedPlatform: 'android' | 'windows' | null;
  setSelectedPlatform: (platform: 'android' | 'windows') => void;

  // Teacher accounts storage
  teacherAccounts: TeacherAccount[];
  addTeacherAccount: (account: TeacherAccount) => void;
  removeTeacherAccount: (username: string) => void;
  updateTeacherName: (username: string, teacherName: string) => void;

  // Current logged-in teacher
  currentTeacher: TeacherAccount | null;
  setCurrentTeacher: (teacher: TeacherAccount | null) => void;

  // Auth status
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
}

export const useGradeStore = create<GradeStore>((set) => ({
  selectedPlatform: null,
  setSelectedPlatform: (platform) => set({ selectedPlatform: platform }),

  teacherAccounts: [],
  addTeacherAccount: (account) =>
    set((state) => {
      // Check if account already exists
      if (state.teacherAccounts.some((a) => a.username === account.username)) {
        return state; // Account already exists
      }
      return {
        teacherAccounts: [...state.teacherAccounts, account],
      };
    }),

  removeTeacherAccount: (username) =>
    set((state) => ({
      teacherAccounts: state.teacherAccounts.filter((a) => a.username !== username),
      currentTeacher: state.currentTeacher?.username === username ? null : state.currentTeacher,
    })),

  updateTeacherName: (username, teacherName) =>
    set((state) => ({
      teacherAccounts: state.teacherAccounts.map((a) =>
        a.username === username ? { ...a, teacherName } : a
      ),
      currentTeacher: state.currentTeacher?.username === username
        ? { ...state.currentTeacher, teacherName }
        : state.currentTeacher,
    })),

  currentTeacher: null,
  setCurrentTeacher: (teacher) => set({ currentTeacher: teacher }),

  isLoggedIn: false,
  setIsLoggedIn: (value) => set({ isLoggedIn: value }),
}));