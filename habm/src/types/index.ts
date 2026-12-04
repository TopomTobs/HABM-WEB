export type EducationEntry = {
  title: string
  institution: string
  year: string
  details: string
}

/** A quote and its attribution, e.g. ['Host so vü Ahnung wie a Kuh beim eislaufen', '- Habelsreitner zu Klaus, 18.11.2024'] */
export type Citation = [text: string, attribution: string]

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
  citations: Citation[]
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