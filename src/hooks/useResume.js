import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio.js'

// True only when a real PDF exists, so visitors never download a broken file.
export default function useResume() {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    fetch(profile.resume, { method: 'HEAD' })
      .then((res) => setAvailable(res.ok && (res.headers.get('content-type') || '').includes('pdf')))
      .catch(() => setAvailable(false))
  }, [])

  return available
}
