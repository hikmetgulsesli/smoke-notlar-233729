import { useState, useCallback, useEffect } from 'react'
import { Note, CreateNoteInput, UpdateNoteInput, NoteFilter, STORAGE_KEY } from '../types'

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9)
}

function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Note[]
  } catch {
    return []
  }
}

function saveNotes(notes: Note[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  } catch {
    // localStorage dolu veya devre dışı
  }
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(loadNotes)
  const [filter, setFilter] = useState<NoteFilter>('all')

  useEffect(() => {
    saveNotes(notes)
  }, [notes])

  const addNote = useCallback((input: CreateNoteInput): Note => {
    const now = new Date().toISOString()
    const note: Note = {
      id: generateId(),
      title: input.title.trim() || 'Başlıksız Not',
      content: input.content.trim(),
      completed: false,
      archived: false,
      createdAt: now,
      updatedAt: now,
    }
    setNotes(prev => [note, ...prev])
    return note
  }, [])

  const updateNote = useCallback((id: string, input: UpdateNoteInput): Note | null => {
    let updated: Note | null = null
    setNotes(prev =>
      prev.map(n => {
        if (n.id !== id) return n
        updated = {
          ...n,
          ...(input.title !== undefined && { title: input.title.trim() || n.title }),
          ...(input.content !== undefined && { content: input.content.trim() }),
          ...(input.completed !== undefined && { completed: input.completed }),
          ...(input.archived !== undefined && { archived: input.archived }),
          updatedAt: new Date().toISOString(),
        }
        return updated
      })
    )
    return updated
  }, [])

  const deleteNote = useCallback((id: string): boolean => {
    let found = false
    setNotes(prev => {
      const filtered = prev.filter(n => {
        if (n.id === id) {
          found = true
          return false
        }
        return true
      })
      return filtered
    })
    return found
  }, [])

  const toggleComplete = useCallback((id: string): Note | null => {
    return updateNote(id, { completed: !notes.find(n => n.id === id)?.completed })
  }, [notes, updateNote])

  const toggleArchive = useCallback((id: string): Note | null => {
    return updateNote(id, { archived: !notes.find(n => n.id === id)?.archived })
  }, [notes, updateNote])

  const filteredNotes = notes.filter(n => {
    if (n.archived) return false
    if (filter === 'active') return !n.completed
    if (filter === 'completed') return n.completed
    return true
  })

  const archivedNotes = notes.filter(n => n.archived)

  return {
    notes: filteredNotes,
    archivedNotes,
    allNotes: notes,
    filter,
    setFilter,
    addNote,
    updateNote,
    deleteNote,
    toggleComplete,
    toggleArchive,
  }
}
