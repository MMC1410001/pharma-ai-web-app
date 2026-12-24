import { X, FileText } from 'lucide-react'
import { UploadForm } from './types'

interface UploadModalProps {
  onClose: () => void
  uploadForm: UploadForm
  onFormChange: (field: keyof UploadForm, value: string | File | null) => void
  onUpload: () => void
  products: string[]
}

export const UploadModal = ({
  onClose,
  uploadForm,
  onFormChange,
  onUpload,
  products
}: UploadModalProps) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFormChange('file', e.target.files[0])
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Upload Audio File</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
            <select
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={uploadForm.productName}
              onChange={(e) => onFormChange('productName', e.target.value)}
            >
              <option value="">Select Product</option>
                <option key={"Acmevita"} value={"Acmevita"}>Acmevita</option>
                <option key={"Acmecal-D"} value={"Acmecal-D"}>Acmecal-D</option>
                <option key={"T-98"} value={"T-98"}>T-98</option>
                <option key={"Zinthrocin"} value={"Zinthrocin"}>Zinthrocin</option>
                <option key={"test"} value={"test"}>test</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
            <select
              className="w-full p-2 border border-gray-300 rounded-lg"
              value={uploadForm.region}
              onChange={(e) => onFormChange('region', e.target.value)}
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
              onChange={(e) => onFormChange('date', e.target.value)}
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
            onClick={onUpload}
          >
            Upload
          </button>
        </div>
      </div>
    </div>
  )
} 