import { X } from 'lucide-react'
import { Recording } from './types'

interface TranscriptModalProps {
  onClose: () => void
  recording: Recording
  audioUrl: string | null
  transcriptTab: string
  onTabChange: (tab: string) => void
}

const ShimmerEffect = () => (
  <div className="animate-[pulse_3s_ease-in-out_infinite]">
    <div className="h-12 bg-gray-200 rounded-lg"></div>
  </div>
)

export const TranscriptModal = ({
  onClose,
  recording,
  audioUrl,
  transcriptTab,
  onTabChange
}: TranscriptModalProps) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-2/3 max-w-4xl max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Transcript View</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Audio Player */}
        <div className="flex items-center space-x-4 mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex-1">
            <div className="w-full">
              {audioUrl ? (
                <audio controls className="w-full">
                  <source src={audioUrl} type="audio/wav" />
                  Your browser does not support the audio element.
                </audio>
              ) : (
                <ShimmerEffect />
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-4">
          <button
            onClick={() => onTabChange("transcript")}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              transcriptTab === "transcript"
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Transcript
          </button>
          <button
            onClick={() => onTabChange("translation")}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              transcriptTab === "translation"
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
              {recording.transcript}
            </p>
          ) : (
            <p className="text-gray-800 leading-relaxed">
              {recording.translation}
            </p>
          )}
        </div>
      </div>
    </div>
  )
} 