'use client';

import React, { useState } from 'react';
import {
  Download,
  RefreshCw,
  ChevronDown,
} from 'lucide-react';
import { summaryData, faqsData, productSignalsData, secondRowFaqs, trendingSignals } from '@/components/dta/data';

interface DashboardProps {
  onProductClick: (product: any) => void;
}

export default function Dashboard({ onProductClick }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('product-signals');

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Main Dashboard */}
        <div className="flex-1 overflow-auto">
          <div className="p-6">
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">Signals Dashboard</h1>
                <p className="text-gray-600 mt-1">Real-time pharmaceutical intelligence and insights</p>
              </div>
              <div className="flex space-x-3">
                <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-50 transition-colors">
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
                <button className="bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition-colors" onClick={() => {
                  window.location.reload();
                }}>
                  <RefreshCw className="w-4 h-4" />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-5 h-5 text-gray-600">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-gray-900">Filters</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
                  <div className="relative">
                    <select className="w-full p-3 border border-gray-200 rounded-lg bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>This Month</option>
                      <option>Last Month</option>
                      <option>Last 3 Months</option>
                      <option>Last 6 Months</option>
                      <option>This Year</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
                  <div className="relative">
                    <select className="w-full p-3 border border-gray-200 rounded-lg bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>ALL Regions</option>
                      <option>North India</option>
                      <option>South India</option>
                      <option>West India</option>
                      <option>East India</option>
                      <option>Maharashtra</option>
                      <option>Punjab</option>
                      <option>Delhi</option>
                      <option>Karnataka</option>
                      <option>Tamil Nadu</option>
                      <option>Gujarat</option>
                      <option>Rajasthan</option>
                      <option>Uttar Pradesh</option>
                      <option>West Bengal</option>
                      <option>Madhya Pradesh</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
                  <div className="relative">
                    <select className="w-full p-3 border border-gray-200 rounded-lg bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>ALL Products</option>
                      <option>ACMECAL-D</option>
                      <option>ACMEVITA</option>
                      <option>ACMEBREATHE PRO</option>
                      <option>ACMEZYME-AP</option>
                      <option>ZERILIX</option>
                      <option>ZENOCIN</option>
                      <option>TelmiKind 250</option>
                      <option>Zenocin Plus</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Therapy Area</label>
                  <div className="relative">
                    <select className="w-full p-3 border border-gray-200 rounded-lg bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>ALL Therapies</option>
                      <option>Cardiology</option>
                      <option>Respiratory</option>
                      <option>Gastroenterology</option>
                      <option>Neurology</option>
                      <option>Oncology</option>
                      <option>Endocrinology</option>
                      <option>Infectious Diseases</option>
                      <option>Orthopedics</option>
                      <option>Dermatology</option>
                      <option>Pediatrics</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              {summaryData.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className={`${item.bgColor} rounded-lg p-6 relative`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-10 h-10 ${item.bgColor} rounded-lg flex items-center justify-center`}>
                        <IconComponent className={`w-5 h-5 ${item.iconColor}`} />
                      </div>
                      <div className={`text-sm font-medium ${item.changeColor} flex items-center`}>
                        {item.change}
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">{item.count}</div>
                    <div className="text-sm font-medium text-gray-700">{item.title}</div>
                  </div>
                );
              })}
            </div>

            {/* Tabs */}
            <div className="mb-6">
              <div className="flex space-x-4">
                <button
                  onClick={() => setActiveTab('product-signals')}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeTab === 'product-signals'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                  Product Signals
                </button>
                <button
                  onClick={() => setActiveTab('faqs')}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeTab === 'faqs'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                  FAQs
                </button>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'product-signals' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* First Row */}
                {productSignalsData.slice(0, 3).map((product, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => onProductClick(product)}
                  >
                    <div className={`${product.color} p-4`}>
                      <h3 className="text-white font-bold text-lg">{product.name}</h3>
                    </div>
                    <div className="p-4 space-y-3 h-[400px] overflow-y-scroll">
                      {product.insights.map((insight, insightIndex) => (
                        <div key={insightIndex} className="bg-gray-100 p-3 rounded text-sm text-gray-700 ">
                        {insight}
                        </div>
                      ))}
                   
                    </div>
                    <button className=" p-4 space-y-3 text-blue-600 text-sm font-medium hover:underline">
                        View Detail Insights →
                      </button>
                  </div>
                ))}

                {/* Second Row */}
                {productSignalsData.slice(3, 6).map((product, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => onProductClick(product)}
                  >
                    <div className={`${product.color} p-4`}>
                      <h3 className="text-white font-bold text-lg">{product.name}</h3>
                    </div>
                    <div className="p-4 space-y-3 h-[400px] overflow-y-scroll">
                      {product.insights.map((insight, insightIndex) => (
                        <div key={insightIndex} className="bg-gray-100 p-3 rounded text-sm text-gray-700">
                          {insight}
                        </div>
                      ))}
                    </div>
                    <button className="p-4 space-y-3 text-blue-600 text-sm font-medium hover:underline">
                        View Detail Insights →
                      </button>

                  </div>
                ))}
              </div>
            )}

            {activeTab === 'faqs' && (
              <div className="space-y-6">
                {/* First Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {faqsData.map((product, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => onProductClick(product)}
                    >
                      <div className={`${product.color} p-4`}>
                        <h3 className="text-white font-bold text-lg">{product.name}</h3>
                      </div>
                      <div className="p-4 space-y-3">
                        {product.categories.map((category, categoryIndex) => (
                          <div key={categoryIndex} className="bg-gray-100 p-3 rounded">
                            <h4 className="font-medium text-sm text-gray-900 mb-1">{category.title}</h4>
                            <p className="text-xs text-gray-600">{category.description}</p>
                          </div>
                        ))}
                        <button className="text-blue-600 text-sm font-medium hover:underline">
                          View Detail Insights →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Second Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {secondRowFaqs.map((product, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => onProductClick(product)}
                    >
                      <div className={`${product.color} p-4`}>
                        <h3 className="text-white font-bold text-lg">{product.name}</h3>
                      </div>
                      <div className="p-4 space-y-3">
                        {product.categories.map((category, categoryIndex) => (
                          <div key={categoryIndex} className="bg-gray-100 p-3 rounded">
                            <h4 className="font-medium text-sm text-gray-900 mb-1">{category.title}</h4>
                            <p className="text-xs text-gray-600">{category.description}</p>
                          </div>
                        ))}
                        <button className="text-blue-600 text-sm font-medium hover:underline">
                          View Detail Insights →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Trending Signals */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Trending Signals</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {trendingSignals.map((signal, index) => (
              <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <p className="text-sm text-gray-800 mb-3 leading-relaxed">{signal.title}</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>{signal.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>{signal.type}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <div className="w-3 h-3 bg-gray-300 rounded-sm"></div>
                    <span>{signal.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                    <span>{signal.category}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Priority:</span>
                    <span className="text-blue-600 font-medium text-sm">{signal.priority}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}