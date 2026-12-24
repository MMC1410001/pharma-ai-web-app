export type AudioModal = "upload" | "transcript" | null

export type Filters = {
  dateFrom: string
  dateTo: string
  region: string
  product: string
  status: string
  search: string
}

export type SortConfig = {
  key: 'date' | 'product' | 'status' | null
  direction: 'asc' | 'desc'
}

export type UploadForm = {
  productName: string
  region: string
  date: string
  file: File | null
}

export type Recording = {
  _id: string
  file_name: string
  date: string
  duration: string
  status: string
  region?: string
  transcript?: string
  translation?: string
  audio_url?: string
} 