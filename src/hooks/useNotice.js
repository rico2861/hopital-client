import { useEffect, useState } from 'react'

export default function useNotice() {
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 4000)
    return () => clearTimeout(timer)
  }, [notice])

  const notify = (type, text) => setNotice({ type, text })

  return [notice, notify]
}
