import { Platform } from 'react-native';
import { createMMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware';

const mmkv = Platform.OS === 'web' ? null : createMMKV({ id: 'trustpod-storage' });

export const zustandStorage: StateStorage = {
  getItem: (name) => {
    if (mmkv) {
      return mmkv.getString(name) ?? null;
    }

    if (typeof localStorage === 'undefined') {
      return null;
    }

    return localStorage.getItem(name);
  },
  setItem: (name, value) => {
    if (mmkv) {
      mmkv.set(name, value);
      return;
    }

    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(name, value);
  },
  removeItem: (name) => {
    if (mmkv) {
      mmkv.remove(name);
      return;
    }

    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.removeItem(name);
  },
};
