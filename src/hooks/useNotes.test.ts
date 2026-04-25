import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useNotes } from '../hooks/useNotes'
import { STORAGE_KEY } from '../types'

describe('useNotes', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('boş not listesi döndürür', () => {
    const { result } = renderHook(() => useNotes())
    expect(result.current.notes).toEqual([])
    expect(result.current.archivedNotes).toEqual([])
  })

  it('not ekler', () => {
    const { result } = renderHook(() => useNotes())
    act(() => {
      result.current.addNote({ title: 'Alışveriş', content: 'Süt, ekmek' })
    })
    expect(result.current.notes).toHaveLength(1)
    expect(result.current.notes[0].title).toBe('Alışveriş')
    expect(result.current.notes[0].content).toBe('Süt, ekmek')
    expect(result.current.notes[0].completed).toBe(false)
  })

  it('başlık boşsa varsayılan başlık atar', () => {
    const { result } = renderHook(() => useNotes())
    act(() => {
      result.current.addNote({ title: '   ', content: 'İçerik' })
    })
    expect(result.current.notes[0].title).toBe('Başlıksız Not')
  })

  it('not siler', () => {
    const { result } = renderHook(() => useNotes())
    let id = ''
    act(() => {
      const note = result.current.addNote({ title: 'Silinecek', content: 'İçerik' })
      id = note.id
    })
    act(() => {
      result.current.deleteNote(id)
    })
    expect(result.current.notes).toHaveLength(0)
  })

  it('tamamlama durumunu değiştirir', () => {
    const { result } = renderHook(() => useNotes())
    let id = ''
    act(() => {
      const note = result.current.addNote({ title: 'Test', content: 'İçerik' })
      id = note.id
    })
    act(() => {
      result.current.toggleComplete(id)
    })
    expect(result.current.notes[0].completed).toBe(true)
    act(() => {
      result.current.toggleComplete(id)
    })
    expect(result.current.notes[0].completed).toBe(false)
  })

  it('arşivleme durumunu değiştirir', () => {
    const { result } = renderHook(() => useNotes())
    let id = ''
    act(() => {
      const note = result.current.addNote({ title: 'Arşiv', content: 'İçerik' })
      id = note.id
    })
    act(() => {
      result.current.toggleArchive(id)
    })
    expect(result.current.notes).toHaveLength(0)
    expect(result.current.archivedNotes).toHaveLength(1)
  })

  it('filtre aktif notları gösterir', () => {
    const { result } = renderHook(() => useNotes())
    act(() => {
      const n1 = result.current.addNote({ title: 'Aktif', content: 'İçerik' })
      result.current.addNote({ title: 'Tamamlandı', content: 'İçerik' })
      result.current.toggleComplete(n1.id)
    })
    act(() => {
      result.current.setFilter('active')
    })
    expect(result.current.notes).toHaveLength(1)
    expect(result.current.notes[0].title).toBe('Tamamlandı')
  })

  it('localStorage kalıcılığı sağlar', () => {
    const { result } = renderHook(() => useNotes())
    act(() => {
      result.current.addNote({ title: 'Kalıcı', content: 'Veri' })
    })
    const raw = localStorage.getItem(STORAGE_KEY)
    expect(raw).toBeTruthy()
    const stored = JSON.parse(raw!)
    expect(stored).toHaveLength(1)
    expect(stored[0].title).toBe('Kalıcı')
  })

  it('localStorage verisini yükler', () => {
    const note = {
      id: 'test-id',
      title: 'Yüklenen',
      content: 'Veri',
      completed: false,
      archived: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify([note]))
    const { result } = renderHook(() => useNotes())
    expect(result.current.notes).toHaveLength(1)
    expect(result.current.notes[0].title).toBe('Yüklenen')
  })
})
