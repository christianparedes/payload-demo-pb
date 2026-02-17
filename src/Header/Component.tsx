import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

import type { Header } from '@/payload-types'

export async function Header() {
  let headerData: Header | null = null
  try {
    headerData = await getCachedGlobal('header', 1)()
  } catch {
    // DB not yet initialized (e.g. during first build) — render with empty data
  }

  return <HeaderClient data={headerData as Header} />
}
