'use client';

import Image from 'next/image';
import { MediaItem } from '@/types/gallery';
import { useGallery } from '@/hooks/useGallery';
import Lightbox from '../Gallery/Lightbox';

interface GridGalleryProps {
  images: MediaItem[];
}

export default function GridGallery({ images }: GridGalleryProps) {
  const {
    selectedItem,
    currentIndex,
    openLightbox,
    closeLightbox,
    goToNext,
    goToPrev,
    canGoNext,
    canGoPrev,
    isLightboxOpen,
  } = useGallery(images);

  return (
    <div className="min-h-screen bg-[#fcfbf7] text-[#2d2a26]">
      {/* Navigation */}
      <nav className="fixed w-full z-40 bg-[#fcfbf7]/90 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-[#2d2a26] flex items-center justify-center text-[#2d2a26] hover:bg-[#2d2a26] hover:text-[#fcfbf7] transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 3L5 6.99h3V14h2V6.99h3L9 3zM16 17.01V10h-2v7.01h-3L15 21l4-3.99h-3z"/>
                </svg>
              </div>
              <span className="font-serif font-bold text-2xl tracking-tighter">Aaron.<span className="text-sm font-mono tracking-widest text-stone-500 ml-1 uppercase">Gallery</span></span>
            </div>

            {/* User Info */}
            <div className="text-right">
              <p className="font-mono text-xs text-stone-500 uppercase tracking-widest">Observer</p>
              <p className="font-serif italic text-sm">& Thinker</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-32 pb-20 px-6 lg:px-12 max-w-[1600px] mx-auto">
        
        {/* Header */}
        <div className="mb-16 border-b border-stone-200 pb-8">
          <p className="font-mono text-xs text-[#cfb997] uppercase tracking-widest mb-2">Personal Archive</p>
          <h1 className="text-5xl md:text-7xl font-serif font-medium leading-tight text-[#2d2a26] mb-6">
            觀察與<em className="font-serif italic text-stone-400">記錄</em>
          </h1>
          <div className="max-w-3xl">
            <p className="text-lg text-stone-600 leading-relaxed mb-4">
              我喜歡觀察事物如何慢慢成形。<br />
              一個想法、一段對話、一個選擇，如何在時間裡留下痕跡。
            </p>
            <p className="text-lg text-stone-600 leading-relaxed mb-4">
              我記錄我所理解的世界——<br />
              那些被忽略的細節、尚未說完的感受，<br />
              以及人在成長途中反覆思考的問題。
            </p>
            <p className="text-stone-500 font-serif italic">
              這不是展示成果的地方，<br />而是保留思考、困惑與誠實的空間。
            </p>
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          
          {/* Quote Block */}
          <div className="break-inside-avoid mb-8 p-8 bg-stone-100 border-l-4 border-[#cfb997]">
            <svg className="w-8 h-8 text-stone-300 mb-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
            </svg>
            <h3 className="text-2xl font-serif leading-relaxed text-[#2d2a26] mb-4">
              &quot;有些感受需要時間才能說清楚，有些想法需要安靜才能看見。&quot;
            </h3>
            <p className="font-mono text-xs text-stone-500 uppercase tracking-widest">— Aaron</p>
          </div>

          {/* Polaroid Style Images */}
          {images.slice(0, 3).map((image, index) => (
            <div 
              key={index}
              className="break-inside-avoid mb-8 group cursor-pointer"
              onClick={() => openLightbox(image)}
            >
              <div className={`bg-white p-3 pb-8 shadow-lg ${index % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0 transition-transform duration-500 ease-out border border-stone-100`}>
                <div className="relative overflow-hidden aspect-[3/4] mb-4 bg-stone-100">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover filter contrast-110 sepia-[0.2] group-hover:sepia-0 transition duration-700"
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 400px, 500px"
                    quality={100}
                  />
                </div>
                <div className="px-2">
                  <h3 className="font-serif font-bold text-xl text-[#2d2a26]">{image.title}</h3>
                  <div className="flex justify-between items-center mt-2 border-t border-stone-100 pt-2">
                    <p className="font-mono text-xs text-stone-500 uppercase tracking-widest">
                      {image.description || '記錄瞬間'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}


          {/* More Images */}
          {images.slice(3, 8).map((image, index) => (
            <div 
              key={index + 3}
              className="break-inside-avoid mb-8 group cursor-pointer"
              onClick={() => openLightbox(image)}
            >
              <div className="bg-white p-1 border border-stone-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover filter saturate-[0.8] group-hover:saturate-100 transition duration-500"
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 400px, 500px"
                  />
                </div>
              </div>
              <div className="flex items-baseline gap-3 mt-3 ml-1">
                <h3 className="font-serif font-bold text-lg text-[#2d2a26]">{image.title}</h3>
                <span className="font-mono text-xs text-stone-400">— 2024</span>
              </div>
            </div>
          ))}

          {/* Reflection Block */}
          <div className="break-inside-avoid mb-8 p-6 bg-gradient-to-br from-stone-100 to-stone-50 border border-stone-200">
            <h3 className="font-mono text-xs uppercase tracking-widest mb-4 text-[#cfb997]">日常觀察</h3>
            <p className="font-serif text-lg leading-relaxed text-[#2d2a26]">
              在匆忙的生活裡，我試著放慢腳步，<br />
              記錄那些稍縱即逝的瞬間與感受。
            </p>
          </div>

          {/* Vintage Camera Style */}
          {images.slice(8, 10).map((image, index) => (
            <div 
              key={index + 8}
              className="break-inside-avoid mb-8 group cursor-pointer"
              onClick={() => openLightbox(image)}
            >
              <div className={`bg-white p-3 pb-8 shadow-lg ${index % 2 === 0 ? 'rotate-2' : '-rotate-2'} hover:rotate-0 transition-transform duration-500`}>
                <div className="relative overflow-hidden aspect-square mb-4">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 400px, 500px"
                  />
                </div>
                <div className="px-2 text-center">
                  <p className="font-serif italic text-lg text-stone-600">{image.title}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Growth Block */}
          <div className="break-inside-avoid mb-8 p-8 bg-stone-50 border border-stone-200">
            <h3 className="font-mono text-xs uppercase tracking-widest mb-4 text-[#cfb997]">成長與思考</h3>
            <p className="font-serif text-lg leading-relaxed text-[#2d2a26] mb-4">
              我喜歡觀察人們，書寫，教學，<br />
              探索關於成長、信仰與生命的想法。
            </p>
            <p className="font-mono text-xs text-stone-500 uppercase tracking-widest">— 個人旅程</p>
          </div>

          {/* Wide Landscape */}
          {images.slice(10).map((image, index) => (
            <div 
              key={index + 10}
              className="break-inside-avoid mb-8 group cursor-pointer"
              onClick={() => openLightbox(image)}
            >
              <div className="relative overflow-hidden shadow-lg">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={600}
                  height={400}
                  className="w-full h-auto filter contrast-[1.15] brightness-90 group-hover:brightness-100 transition duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <h3 className="font-serif text-white text-xl italic">{image.title}</h3>
                  <p className="font-mono text-xs text-white/70 mt-1 uppercase tracking-widest">記憶片段</p>
                </div>
              </div>
            </div>
          ))}

        </div>

        {/* Footer */}
        <div className="mt-20 text-center border-t border-stone-200 pt-10">
          <p className="font-serif italic text-lg text-stone-500 mb-4">觀察 • 記錄 • 思考</p>
          <div className="font-mono text-xs text-stone-400">
            <div className="font-bold">AARON&apos;S ARCHIVE</div>
            <div>日常觀察</div>
            <div>內心對話</div>
            <div>成長足跡</div>
            <div>思考記錄</div>
            <div>生活感悟</div>
            <div>誠實時刻</div>
          </div>
        </div>

      </main>

      {/* Lightbox */}
      {isLightboxOpen && selectedItem && (
        <Lightbox
          item={selectedItem}
          onClose={closeLightbox}
          onNext={canGoNext ? goToNext : undefined}
          onPrev={canGoPrev ? goToPrev : undefined}
          currentIndex={currentIndex}
          totalItems={images.length}
        />
      )}
    </div>
  );
}
