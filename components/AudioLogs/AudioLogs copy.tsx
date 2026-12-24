"use client"

import { useEffect, useState, useRef } from "react"
import { Upload, FileText, User, Play, X, ChevronUp, ChevronDown, Filter } from "lucide-react"

type AudioModal = "upload" | "transcript" | null

// Define filter types
type Filters = {
  dateFrom: string
  dateTo: string
  region: string
  product: string
  status: string
  search: string
}

// Define sort configuration
type SortConfig = {
  key: 'date' | 'product' | 'status' | null
  direction: 'asc' | 'desc'
}

// Shimmer effect component
const Shimmer = ({ className }: { className: string }) => (
  <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
)

export default function AudioLogs() {
  const [audioModal, setAudioModal] = useState<AudioModal>(null)
  const [transcriptTab, setTranscriptTab] = useState("transcript")
  const [recordingsData, setRecordingsData] = useState<any[]>([])
  const [filteredData, setFilteredData] = useState<any[]>([])
  const [products, setProducts] = useState<string[]>([])
  const [singleRecordingsData, setSingleRecordingsData] = useState<any>({})
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioBlob, setAudioBlob] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [uploadForm, setUploadForm] = useState({
    productName: "",
    region: "Maharashtra",
    date: new Date().toISOString().split('T')[0],
    file: null as File | null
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
      const uniqueProducts = Array.from(new Set(documents.map((doc: any) => (doc.file_name as string).split('.')[0]))).filter(Boolean) as string[]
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
  const sortData = (data: any[]) => {
    if (!sortConfig.key) return data

    return [...data].sort((a, b) => {
      let aValue = a[sortConfig.key!]
      let bValue = b[sortConfig.key!]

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

  // Get sort icon
  const getSortIcon = (key: 'date' | 'product' | 'status') => {
    if (sortConfig.key !== key) return null
    return sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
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
      filtered = filtered.filter(
        (record) =>
          (record.file_name as string).split('.')[0].toLowerCase().includes(searchLower) || 
          record.region?.toLowerCase().includes(searchLower),
      )
    }

    // Apply product filter
    if (filters.product !== "ALL") {
      filtered = filtered.filter((record) => (record.file_name as string).split('.')[0] === filters.product)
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


  const handleTranscriptClick = (record: any) => {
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadForm(prev => ({
        ...prev,
        file: e.target.files![0]
      }));
    }
  };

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
          {isLoading ? (
            // Loading state for stats cards
            <>
              {[...Array(4)].map((_, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                  <Shimmer className="h-8 w-16 mb-2" />
                  <Shimmer className="h-4 w-24" />
                </div>
              ))}
            </>
          ) : (
            // Actual stats cards
            <>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-gray-900">{recordingsData.length}</div>
                <div className="text-gray-600">Recordings</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-gray-900">
                  {recordingsData.filter((r) => r.status === "Completed").length}
                </div>
                <div className="text-gray-600">Transcription Completed</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-gray-900">
                  {recordingsData.filter((r) => r.status === "Completed").length}
                </div>
                <div className="text-gray-600">Translation Completed</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-gray-900">
                  {recordingsData.filter((r) => r.status === "Completed").length}
                </div>
                <div className="text-gray-600">Insights Extracted</div>
              </div>
            </>
          )}
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
          <div className="flex gap-1 items-center mb-3 text-sm font-medium text-gray-700 mb-2">
            <Filter className="w-4 h-4 text-green-500" /> Filters
          </div>

          <div className="grid grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date From</label>
              <input
                type="date"
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filters.dateFrom}
                onChange={(e) => handleFilterChange("dateFrom", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date To</label>
              <input
                type="date"
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filters.dateTo}
                onChange={(e) => handleFilterChange("dateTo", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filters.region}
                onChange={(e) => handleFilterChange("region", e.target.value)}
              >
                <option>ALL</option>
                <option>Maharashtra</option>
                <option>North India</option>
                <option>South India</option>
                <option>Punjab</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filters.product}
                onChange={(e) => handleFilterChange("product", e.target.value)}
              >
                <option>ALL</option>
                {products.map((product, index) => (
                  <option key={index}>{product}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filters.status}
                onChange={(e) => handleFilterChange("status", e.target.value)}
              >
                <option value="ALL">All</option>
                <option value="Completed">Completed</option>
                <option value="Processing">Processing</option>
                <option value="Failed">Failed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">All Recordings</button>
          <button className="bg-blue-100 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-200">My Recordings</button>
        </div>

        {/* Recordings Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('date')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Date</span>
                    {getSortIcon('date')}
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('product')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Product Name</span>
                    {getSortIcon('product')}
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('status')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Status</span>
                    {getSortIcon('status')}
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Region
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {isLoading ? (
                // Loading state for table rows
                [...Array(5)].map((_, index) => (
                  <tr key={index} className="animate-pulse">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Shimmer className="h-4 w-24" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Shimmer className="h-4 w-32" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Shimmer className="h-4 w-16" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Shimmer className="h-4 w-20" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Shimmer className="h-4 w-24" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <Shimmer className="h-4 w-4" />
                        <Shimmer className="h-4 w-4" />
                      </div>
                    </td>
                  </tr>
                ))
              ) : paginatedData.length > 0 ? (
                paginatedData.map((record, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{(record.file_name as string).split('.')[0]}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.duration}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${record.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : (record.status as string).startsWith ("Failed") ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                          }`}
                      >
                        {(record.status as string).startsWith('Failed') ? 'Failed' : record.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.region || "Maharashtra"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleTranscriptClick(record)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <User className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                    No recordings found matching your filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Pagination Controls - Only show when not loading */}
          {!isLoading && totalPages > 1 && (
            <div className="px-6 py-4 flex items-center justify-between border-t border-gray-200">
              <div className="flex-1 flex justify-between sm:hidden">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-700">
                    Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
                    <span className="font-medium">
                      {Math.min(startIndex + itemsPerPage, filteredData.length)}
                    </span>{' '}
                    of <span className="font-medium">{filteredData.length}</span> results
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                    >
                      Previous
                    </button>
                    {[...Array(totalPages)].map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentPage(index + 1)}
                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                          currentPage === index + 1
                            ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                    >
                      Next
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      {audioModal === "upload" && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Upload Audio File</h3>
              <button onClick={() => setAudioModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  value={uploadForm.productName}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, productName: e.target.value }))}
                >
                  <option value="">Select Product</option>
                  {products.map((product, index) => (
                    <option key={index} value={product}>{product}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  value={uploadForm.region}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, region: e.target.value }))}
                >
                  <option value="">Select Region</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="North India">North India</option>
                  <option value="South India">South India</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  value={uploadForm.date}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Audio</label>
                <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center">
                  <input
                    type="file"
                    accept=".mp3,.wav,.ogg"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <FileText className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-blue-600 font-medium">
                      {uploadForm.file ? uploadForm.file.name : "Drop here or Browse"}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Accepted File Types: mp3, wav, ogg</p>
                  </label>
                </div>
              </div>

              <button
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                onClick={handleUpload}
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transcript Modal */}
      {audioModal === "transcript" && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-2/3 max-w-4xl max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Transcript View</h3>
              <button onClick={() => {setAudioModal(null);
                setAudioUrl(null);
              }}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Audio Player */}
            <div className="flex items-center space-x-4 mb-6 p-4 bg-gray-50 rounded-lg">
              <button className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                {/* <Play className="w-6 text-white ml-1" />
                 */}


              </button>
              <div className="flex-1">
                <div className="w-full">
                  <audio controls className="w-full">
                    {audioUrl && (
                      <>
                        <source src={audioUrl} type="audio/wav" />
                      </>
                    )}
                    Your browser does not support the audio element.
                  </audio>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex space-x-4 mb-4">
              <button
                onClick={() => setTranscriptTab("transcript")}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${transcriptTab === "transcript"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
              >
                Transcript
              </button>
              <button
                onClick={() => setTranscriptTab("translation")}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${transcriptTab === "translation"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
              >
                Translation
              </button>
            </div>

            {/* Content */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              {transcriptTab === "transcript" ? (
                <p className="text-gray-800 leading-relaxed">
                  {singleRecordingsData.transcript}
                </p>
              ) : (
                <p className="text-gray-800 leading-relaxed">
                  {singleRecordingsData.translation}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
