import { useState, useCallback, useMemo } from 'react';
import { MediaItem } from '@/types/gallery';

export const useGallery = (items: MediaItem[]) => {
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = useCallback((item: MediaItem) => {
    setSelectedItem(item);
    setCurrentIndex(items.findIndex(i => i.id === item.id));
  }, [items]);

  const closeLightbox = useCallback(() => {
    setSelectedItem(null);
    setCurrentIndex(0);
  }, []);

  const goToNext = useCallback(() => {
    if (currentIndex < items.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setSelectedItem(items[nextIndex]);
    }
  }, [currentIndex, items]);

  const goToPrev = useCallback(() => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      setSelectedItem(items[prevIndex]);
    }
  }, [currentIndex, items]);

  const canGoNext = useMemo(() => currentIndex < items.length - 1, [currentIndex, items.length]);
  const canGoPrev = useMemo(() => currentIndex > 0, [currentIndex]);

  return {
    selectedItem,
    currentIndex,
    openLightbox,
    closeLightbox,
    goToNext,
    goToPrev,
    canGoNext,
    canGoPrev,
    isLightboxOpen: selectedItem !== null,
  };
};