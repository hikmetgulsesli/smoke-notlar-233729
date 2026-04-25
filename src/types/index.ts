/** Not veri modeli */
export interface Note {
  id: string
  title: string
  content: string
  completed: boolean
  archived: boolean
  createdAt: string
  updatedAt: string
}

/** Not oluşturma için input */
export interface CreateNoteInput {
  title: string
  content: string
}

/** Not güncelleme için input */
export interface UpdateNoteInput {
  title?: string
  content?: string
  completed?: boolean
  archived?: boolean
}

/** Filtre tipi */
export type NoteFilter = 'all' | 'active' | 'completed'

/** localStorage anahtarı */
export const STORAGE_KEY = 'smoke-notlar-notes'
