import { Recording } from './types'

const Shimmer = ({ className }: { className: string }) => (
  <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
)

interface StatsCardsProps {
  isLoading: boolean
  recordingsData: Recording[]
}

export const StatsCards = ({ isLoading, recordingsData }: StatsCardsProps) => {
  if (isLoading) {
    return (
      <>
        {[...Array(4)].map((_, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
            <Shimmer className="h-8 w-16 mb-2" />
            <Shimmer className="h-4 w-24" />
          </div>
        ))}
      </>
    )
  }

  return (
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
  )
} 