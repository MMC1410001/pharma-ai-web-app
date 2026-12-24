"use client"

import { useEffect, useState, useRef } from "react"
import { Upload } from "lucide-react"
import { AudioModal, Filters, Recording, SortConfig, UploadForm } from "./components/types"
import { StatsCards } from "./components/StatsCards"
import { Filters as FiltersComponent } from "./components/Filters"
import { RecordingsTable } from "./components/RecordingsTable"
import { UploadModal } from "./components/UploadModal"
import { TranscriptModal } from "./components/TranscriptModal"

export default function AudioLogs() {
  const [audioModal, setAudioModal] = useState<AudioModal>(null)
  const [transcriptTab, setTranscriptTab] = useState("transcript")
  const [recordingsData, setRecordingsData] = useState<Recording[]>([])
  const [filteredData, setFilteredData] = useState<Recording[]>([])
  const [products, setProducts] = useState<string[]>([])
  const [singleRecordingsData, setSingleRecordingsData] = useState<Recording>({} as Recording)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioBlob, setAudioBlob] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [uploadForm, setUploadForm] = useState<UploadForm>({
    productName: "",
    region: "Maharashtra",
    date: new Date().toISOString().split('T')[0],
    file: null
  })

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Sorting state
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: 'date',
    direction: 'desc'
  })

  // Initialize filters
  const [filters, setFilters] = useState<Filters>({
    dateFrom: "",
    dateTo: "",
    region: "ALL",
    product: "ALL",
    status: "ALL",
    search: "",
  })

  const fetchAudio = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_AUDIO_Endpoint}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`Failed to fetch Audio: ${response.statusText}`)
      }

      const data = await response.json()
      const documents = data.documents || []

      setRecordingsData(documents)
      setFilteredData(documents)

      // Extract unique products for dropdowns
      const uniqueProducts = Array.from(new Set(documents.map((doc: Recording) => (doc.file_name as string).split('.')[0]))).filter(Boolean) as string[]
      setProducts(uniqueProducts)
    } catch (error) {
      console.error("Error fetching messages:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Fetch audio recordings data
  useEffect(() => {
    fetchAudio()
  }, [])

  // Sort function
  const sortData = (data: Recording[]) => {
    if (!sortConfig.key) return data

    return [...data].sort((a, b) => {
      let aValue: any
      let bValue: any

      // Special handling for product name (extract from file_name)
      if (sortConfig.key === 'product') {
        aValue = (a.file_name as string).split('.')[0]
        bValue = (b.file_name as string).split('.')[0]
      }

      // Special handling for date
      if (sortConfig.key === 'date') {
        aValue = new Date(a.date).getTime()
        bValue = new Date(b.date).getTime()
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1
      }
      return 0
    })
  }

  // Handle sort click
  const handleSort = (key: 'date' | 'product' | 'status') => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  // Handle filter changes
  const handleFilterChange = (filterName: keyof Filters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }))
  }

  // Apply filters whenever filters or recordingsData changes
  useEffect(() => {
    let filtered = [...recordingsData]

    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      const productNames = ['acmevita', 'acmecal-d', 't-98', 'zinthrocin', 'acmecal-d & acmevita']
      
      filtered = filtered.filter((record) => {
        const fileName = (record.file_name as string).split('.')[0].toLowerCase()
        return productNames.some(product => {
          // Remove any numbers and extra spaces for comparison
          const cleanFileName = fileName.replace(/\d+/g, '').trim()
          const cleanProduct = product.replace(/\d+/g, '').trim()
          return cleanFileName.includes(cleanProduct)
        }) || record.region?.toLowerCase().includes(searchLower)
      })
    }

    // Apply product filter
    if (filters.product !== "ALL") {
      filtered = filtered.filter((record) => {
        const fileName = (record.file_name as string).split('.')[0].toLowerCase()
        const cleanFileName = fileName.replace(/\d+/g, '').trim()
        const cleanProduct = filters.product.toLowerCase().replace(/\d+/g, '').trim()
        return cleanFileName.includes(cleanProduct)
      })
    }

    // Apply status filter
    if (filters.status !== "ALL") {
      filtered = filtered.filter((record) =>
        filters.status === 'Failed'
          ? (record.status as string).startsWith('Failed')
          : record.status === filters.status
      )
    }

    // Apply region filter
    if (filters.region !== "ALL") {
      filtered = filtered.filter((record) =>
        !record.region ? filters.region === "Maharashtra" : record.region === filters.region,
      )
    }

    // Apply date range filter
    if (filters.dateFrom || filters.dateTo) {
      filtered = filtered.filter((record) => {
        if (!record.date) return true
        const recordDate = new Date(record.date)
        const fromDate = filters.dateFrom ? new Date(filters.dateFrom) : null
        const toDate = filters.dateTo ? new Date(filters.dateTo) : null

        if (fromDate && toDate) {
          return recordDate >= fromDate && recordDate <= toDate
        } else if (fromDate) {
          return recordDate >= fromDate
        } else if (toDate) {
          return recordDate <= toDate
        }
        return true
      })
    }

    // Apply sorting
    filtered = sortData(filtered)
    setFilteredData(filtered)
    setCurrentPage(1) // Reset to first page when filters change
  }, [filters, recordingsData, sortConfig])

  // Calculate pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage)

  const fetchAudioFromGCP = async (gsUrl: string) => {
    // Remove 'gs://acmeai_pharma_audios/' from the URL
    const prefix = 'gs://acmeai_pharma_audios/';
    const fileName = gsUrl.startsWith(prefix) ? gsUrl.slice(prefix.length) : gsUrl;

    const res = await fetch(`/api/get-audio-url?file=${encodeURIComponent(fileName)}`);
    const data = await res.json();

    if (data.url) {
      setAudioUrl(data.url);
    }
  };

  const handleTranscriptClick = (record: Recording) => {
    setAudioModal("transcript")
    const fetchAudioDetails = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_AUDIO_Endpoint}/${record._id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })

        if (!response.ok) {
          throw new Error(`Failed to fetch Audio: ${response.statusText}`)
        }

        const data = await response.json()
        const documents = data || {}

        setSingleRecordingsData(documents)
        if (documents.audio_url) {
          await fetchAudioFromGCP(documents.audio_url)
        }
      } catch (error) {
        console.error("Error fetching messages:", error)
      }
    }

    fetchAudioDetails()
  }

  useEffect(() => {
    return () => {
      // Cleanup audio blob URL when component unmounts
      if (audioBlob) {
        URL.revokeObjectURL(audioBlob)
      }
    }
  }, [audioBlob])

  const handlePlayPause = () => {
    if (audioRef.current && audioBlob) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.addEventListener('ended', () => {
        setIsPlaying(false)
      })
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('ended', () => {
          setIsPlaying(false)
        })
      }
    }
  }, [])

  const handleUpload = async () => {
    if (!uploadForm.file || !uploadForm.productName || !uploadForm.region || !uploadForm.date) {
      alert("Please fill in all fields and select a file");
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', uploadForm.file);
      formData.append('region', uploadForm.region);
      formData.append('product_name', uploadForm.productName);
      formData.append('date', uploadForm.date);

      const response = await fetch(`${process.env.NEXT_PUBLIC_AUDIO_UPLOAD_Endpoint}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      // Reset form and close modal
      setUploadForm({
        productName: "",
        region: "Maharashtra",
        date: new Date().toISOString().split('T')[0],
        file: null
      });
      setAudioModal(null);
      fetchAudio();
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Failed to upload file. Please try again.");
    }
  };

  return (
    <div className="flex-1 bg-gray-50 overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Audio Logs</h1>
          </div>
          <button
            onClick={() => setAudioModal("upload")}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Recording</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <StatsCards isLoading={isLoading} recordingsData={recordingsData} />
        </div>

        {/* Search and Filters */}
        <FiltersComponent
          filters={filters}
          onFilterChange={handleFilterChange}
        />

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">All Recordings</button>
          <button className="bg-blue-100 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-200">My Recordings</button>
        </div>

        {/* Recordings Table */}
        <RecordingsTable
          isLoading={isLoading}
          paginatedData={paginatedData}
          sortConfig={sortConfig}
          onSort={handleSort}
          onTranscriptClick={handleTranscriptClick}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          startIndex={startIndex}
          itemsPerPage={itemsPerPage}
          totalItems={filteredData.length}
        />
      </div>

      {/* Upload Modal */}
      {audioModal === "upload" && (
        <UploadModal
          onClose={() => setAudioModal(null)}
          uploadForm={uploadForm}
          onFormChange={(field, value) => setUploadForm(prev => ({ ...prev, [field]: value }))}
          onUpload={handleUpload}
          products={products}
        />
      )}

      {/* Transcript Modal */}
      {audioModal === "transcript" && (
        <TranscriptModal
          onClose={() => {
            setAudioModal(null);
            setAudioUrl(null);
          }}
          recording={singleRecordingsData}
          audioUrl={audioUrl}
          transcriptTab={transcriptTab}
          onTabChange={setTranscriptTab}
        />
      )}
    </div>
  )
}
