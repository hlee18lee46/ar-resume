'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import { ARLoading } from '@/components/ar/ar-loading'

// Dynamically import the AR experience to avoid SSR issues
const ARExperience = dynamic(() => import('@/components/ar/ar-experience'), {
  ssr: false,
  loading: () => <ARLoading />,
})

export default function ARPage() {
  return (
    <main className="relative w-full h-screen overflow-hidden bg-black">
      <Suspense fallback={<ARLoading />}>
        <ARExperience />
      </Suspense>
    </main>
  )
}
