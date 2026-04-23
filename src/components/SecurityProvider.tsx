'use client'

import { useEffect } from 'react'
import { initSecurity } from '@/lib/security'

export default function SecurityProvider() {
  useEffect(() => {
    // senior-security: init only on client, never during SSR
    const cleanup = initSecurity()
    return cleanup
  }, [])

  return null // renders nothing — side-effects only
}
