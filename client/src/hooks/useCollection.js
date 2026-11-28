/**
 * useCollection.js
 * Loads one backend collection and keeps it in component state, with the
 * CRUD calls that keep that state in step with the database.
 *
 *   const projects = useCollection(projectsApi)
 *   projects.items, projects.loading, projects.error
 *   await projects.create(values)     -> POST, then adds the saved document
 *   await projects.update(id, values) -> PUT, then swaps in the saved document
 *   await projects.remove(id)         -> DELETE, then drops it
 *   await projects.removeAll()        -> DELETE all, then empties the list
 *
 * Each call waits for the server before changing the list, so what is on
 * screen is always what is in MongoDB. Errors are thrown back to the caller.
 */
import { useCallback, useEffect, useState } from 'react'

export default function useCollection(api, { enabled = true } = {}) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(enabled)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setItems(await api.list())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [api])

  // First load. The "cancelled" flag ignores a response that arrives after
  // the page has been left (or after StrictMode's double-run in development).
  useEffect(() => {
    if (!enabled) return undefined
    let cancelled = false
    api
      .list()
      .then((docs) => {
        if (!cancelled) setItems(docs)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [api, enabled])

  const create = useCallback(
    async (values) => {
      const saved = await api.create(values)
      setItems((previous) => [saved, ...previous])
      return saved
    },
    [api]
  )

  const update = useCallback(
    async (id, values) => {
      const saved = await api.update(id, values)
      setItems((previous) => previous.map((item) => (item._id === id ? saved : item)))
      return saved
    },
    [api]
  )

  const remove = useCallback(
    async (id) => {
      await api.remove(id)
      setItems((previous) => previous.filter((item) => item._id !== id))
    },
    [api]
  )

  const removeAll = useCallback(async () => {
    await api.removeAll()
    setItems([])
  }, [api])

  return { items, loading, error, reload, create, update, remove, removeAll }
}
