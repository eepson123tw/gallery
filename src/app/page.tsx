'use client';

import GridGallery from '@/components/GridGallery/GridGallery';
import { sampleImages } from '@/data/mockData';

export default function Home() {
  return <GridGallery images={sampleImages} />;
}
