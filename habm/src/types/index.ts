export type EducationEntry = {
  title: string
  institution: string
  year: string
  details: string
}

export type Person = {
  id: string
  name: string
  role: string
  profileImage?: string
  summary: string
  education: EducationEntry[]
  skills: string[]
  highlights: string[]
  placeholders: string[]
  citations: string[]
  /** Public folder holding this person's gallery images, e.g. '/LOLO'. See getPersonImages. */
  folder: string
}

export type Animal = {
  id: string
  name: string
  picture: string
  reason: string
}

export type View = 'persons' | 'packliste' | 'verhoer'