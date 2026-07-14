'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const router = useRouter()
  const timer = useRef(null)

  function handleChange(e) {
    const val = e.target.value
    setQuery(val)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      if (val.trim()) {
        router.push(`/search?q=${encodeURIComponent(val)}`)
      } else {
        router.push('/')
      }
    }, 500)
  }

  return (
    <input
      type="text"
      className="search-input"
      placeholder="Search movies..."
      value={query}
      onChange={handleChange}
    />
  )
}