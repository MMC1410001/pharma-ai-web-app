import { Filter } from 'lucide-react'
import { Filters as FiltersType } from './types'

interface FiltersProps {
  filters: FiltersType
  onFilterChange: (filterName: keyof FiltersType, value: string) => void
}

const PRODUCTS = [
  'Acmevita',
  'Acmecal-D',
  'T-98',
  'Zinthrocin',
  'test'
]

export const Filters = ({ filters, onFilterChange }: FiltersProps) => {
  return (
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
            onChange={(e) => onFilterChange("dateFrom", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Date To</label>
          <input
            type="date"
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={filters.dateTo}
            onChange={(e) => onFilterChange("dateTo", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
          <select
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={filters.region}
            onChange={(e) => onFilterChange("region", e.target.value)}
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
            onChange={(e) => onFilterChange("product", e.target.value)}
          >
            <option>ALL</option>
            {PRODUCTS.map((product, index) => (
              <option key={index}>{product}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={filters.status}
            onChange={(e) => onFilterChange("status", e.target.value)}
          >
            <option value="ALL">All</option>
            <option value="Completed">Completed</option>
            <option value="Processing">Processing</option>
            <option value="Failed">Failed</option>
          </select>
        </div>
      </div>
    </div>
  )
} 