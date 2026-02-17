import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    <img
      alt="puls-berufe.ch"
      width={220}
      height={37}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('max-w-[13.75rem] w-full h-[37px]', className)}
      src="/puls-berufe.svg"
    />
  )
}
