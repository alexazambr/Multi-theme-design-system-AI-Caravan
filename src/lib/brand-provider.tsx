'use client'

import { createContext, useContext, useEffect, useState } from 'react'

export type Brand = 'core' | 'vibe' | 'night'

type BrandContextType = {
  brand: Brand
  setBrand: (brand: Brand) => void
}

const BrandContext = createContext<BrandContextType | undefined>(undefined)

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [brand, setBrandState] = useState<Brand>('core')

  const updateBrandUI = (targetBrand: Brand) => {
    const root = document.documentElement

    // Set data attribute
    root.dataset.brand = targetBrand

    // Handle dark mode for "night"
    if (targetBrand === 'night') {
      root.classList.add('dark')
      root.style.colorScheme = 'dark'
    } else {
      root.classList.remove('dark')
      root.style.colorScheme = 'light'
    }
  }

  const setBrand = (next: Brand) => {
    setBrandState(next)
    updateBrandUI(next)
  }

  useEffect(() => {
    updateBrandUI(brand)
  }, [brand])

  return (
    <BrandContext.Provider value={{ brand, setBrand }}>
      {children}
    </BrandContext.Provider>
  )
}

export function useBrand() {
  const context = useContext(BrandContext)
  if (!context) {
    throw new Error('useBrand must be used within BrandProvider')
  }
  return context
}
