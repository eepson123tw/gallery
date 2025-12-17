'use client';

import Image from 'next/image';
import { useEffect, useCallback } from 'react';
import { MediaItem } from '@/types/gallery';

interface LightboxProps {
  item: MediaItem;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  currentIndex: number;
  totalItems: number;
}

export default function Lightbox({
  item,
  onClose,
  onNext,
  onPrev,
  currentIndex,
  totalItems,
}: LightboxProps) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowRight' && onNext) onNext();
    if (e.key === 'ArrowLeft' && onPrev) onPrev();
  }, [onClose, onNext, onPrev]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [handleKeyDown]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-90 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl max-h-screen p-4 w-full h-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div className="text-white">
            <h3 className="text-lg font-medium">{item.title}</h3>
            {item.description && (
              <p className="text-sm text-gray-300 mt-1">{item.description}</p>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-white text-sm">
              {currentIndex + 1} of {totalItems}
            </span>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 transition-colors p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 flex items-center justify-center relative">
          {/* Previous button */}
          {onPrev && (
            <button
              onClick={onPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Image/Video */}
          <div className="relative max-w-full max-h-full">
            {item.type === 'image' ? (
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width || 1200}
                height={item.height || 800}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
                priority
                quality={100}
              />
            ) : (
              <video
                src={item.src}
                controls
                className="max-w-full max-h-[80vh] rounded-lg"
                preload="metadata"
              >
                Your browser does not support the video tag.
              </video>
            )}
          </div>

          {/* Next button */}
          {onNext && (
            <button
              onClick={onNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
