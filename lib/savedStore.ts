import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SavedProduct {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: string;
}

interface SavedStore {
  savedProducts: SavedProduct[];
  savedIds: Set<string>;
  toggle: (product: SavedProduct) => void;
  remove: (id: string) => void;
  isSaved: (id: string) => boolean;
}

// Zustand store - persisted to localStorage
export const useSavedStore = create<SavedStore>()(
  persist(
    (set, get) => ({
      savedProducts: [],
      savedIds: new Set<string>(),
      toggle: (product: SavedProduct) => {
        set((state) => {
          const exists = state.savedProducts.some((p) => p.id === product.id);
          const nextProducts = exists
            ? state.savedProducts.filter((p) => p.id !== product.id)
            : [...state.savedProducts, product];
          return {
            savedProducts: nextProducts,
            savedIds: new Set(nextProducts.map((p) => p.id)),
          };
        });
      },
      remove: (id: string) => {
        set((state) => {
          const nextProducts = state.savedProducts.filter((p) => p.id !== id);
          return {
            savedProducts: nextProducts,
            savedIds: new Set(nextProducts.map((p) => p.id)),
          };
        });
      },
      isSaved: (id: string) => {
        return get().savedProducts.some((p) => p.id === id);
      },
    }),
    {
      name: 'k-glow-saved',
      // Re-hydrate Set from serialized array
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.savedIds = new Set(state.savedProducts.map((p) => p.id));
        }
      },
    }
  )
);
