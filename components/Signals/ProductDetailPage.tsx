'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  Download,
  FileText,
  User,
  ChevronDown
} from 'lucide-react';

interface ProductDetailPageProps {
  selectedProduct: string | null;
  onBackToDashboard: () => void;
}

type DetailTab = 'insights' | 'faqs' | 'recordings';

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  selectedProduct,
  onBackToDashboard
}) => {
  const [activeDetailTab, setActiveDetailTab] = useState<DetailTab>('insights');

  return (
    <div className="flex-1 bg-gray-50 overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBackToDashboard}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {selectedProduct ? selectedProduct : ''} Detail View
              </h1>
            </div>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Download Report</span>
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
              <select className="w-full p-2 border border-gray-300 rounded-lg">
                <option>This Month</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
              <select className="w-full p-2 border border-gray-300 rounded-lg">
                <option>ALL</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Occurrence</label>
              <select className="w-full p-2 border border-gray-300 rounded-lg">
                <option>&gt; 10</option>
              </select>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-blue-100 p-6 rounded-lg">
            <div className="text-3xl font-bold text-blue-600">12</div>
            <div className="text-gray-600">Insights</div>
          </div>
          <div className="bg-purple-100 p-6 rounded-lg">
            <div className="text-3xl font-bold text-purple-600">5</div>
            <div className="text-gray-600">Actions</div>
          </div>
          <div className="bg-purple-100 p-6 rounded-lg">
            <div className="text-3xl font-bold text-purple-600">6</div>
            <div className="text-gray-600">Adverse Event</div>
          </div>
          <div className="bg-green-100 p-6 rounded-lg">
            <div className="text-3xl font-bold text-green-600">73%</div>
            <div className="text-gray-600">Sentiment Score</div>
          </div>
        </div>

        {/* Weekly Summary */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Product Summary</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants.</li>
            <li>• Feedback points to suboptimal and outdated blister and strip packaging designs.</li>
            <li>• Multiple doctors requested patient education leaflets on bone health and proper use.</li>
            <li>• Comparisons with competitors indicate a need to re-evaluate the current pricing strategy.</li>
            <li>• Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants.</li>
            <li>• Feedback points to suboptimal and outdated blister and strip packaging designs.</li>
            <li>• Multiple doctors requested patient education leaflets on bone health and proper use.</li>
          </ul>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveDetailTab('insights')}
            className={`px-6 py-2 rounded-lg ${
              activeDetailTab === 'insights' 
                ? 'bg-blue-600 text-white' 
                : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
            }`}
          >
            Insights & Recommendations
          </button>
          <button
            onClick={() => setActiveDetailTab('faqs')}
            className={`px-6 py-2 rounded-lg ${
              activeDetailTab === 'faqs' 
                ? 'bg-blue-600 text-white' 
                : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
            }`}
          >
            FAQs
          </button>
          <button
            onClick={() => setActiveDetailTab('recordings')}
            className={`px-6 py-2 rounded-lg ${
              activeDetailTab === 'recordings' 
                ? 'bg-blue-600 text-white' 
                : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
            }`}
          >
            All Recordings
          </button>
        </div>

        {/* Tab Content */}
        {activeDetailTab === 'insights' && (
          <div className="space-y-6">
            {/* Chart Placeholder */}
            <div className="bg-blue-50 p-8 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <div className="flex space-x-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                    <span>Price</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                    <span>Competition</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <span>Efficacy</span>
                  </div>
                </div>
              </div>
              <div className="h-48 flex items-end justify-between">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May'].map((month, index) => (
                  <div key={month} className="flex flex-col items-center space-y-2">
                    <div className="flex space-x-1">
                      <div className="w-2 bg-cyan-400 rounded-t" style={{ height: `${20 + index * 15}px` }}></div>
                      <div className="w-2 bg-gray-400 rounded-t" style={{ height: `${15 + index * 10}px` }}></div>
                      <div className="w-2 bg-blue-600 rounded-t" style={{ height: `${25 + index * 8}px` }}></div>
                    </div>
                    <span className="text-xs text-gray-600">{month}</span>
                  </div>
                ))}
              </div>
              <div className="text-center text-sm text-gray-600 mt-4">Monthly Theme Occurrence</div>
            </div>

            {/* Insight Cards */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { title: 'Price Sensitivity', count: 67, color: 'bg-cyan-100' },
                { title: 'Product Efficacy', count: 42, color: 'bg-blue-100' },
                { title: 'Competition', count: 10, color: 'bg-gray-100' }
              ].map((card, index) => (
                <div key={index} className={`${card.color} p-6 rounded-lg`}>
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-semibold text-gray-900">{card.title}</h4>
                    <span className="bg-gray-800 text-white text-sm px-2 py-1 rounded-full">{card.count}</span>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants.</li>
                    <li>• Feedback points to suboptimal and outdated blister and strip packaging designs.</li>
                    <li>• Multiple doctors requested patient education leaflets on bone health and proper use.</li>
                    <li>• Comparisons with competitors indicate a need to re-evaluate the current pricing strategy.</li>
                  </ul>
                </div>
              ))}
            </div>

            {/* Action Section */}
            <div className="bg-purple-50 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-4">Action</h4>
              <ul className="space-y-3 text-gray-700">
                <li>• Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants. Feedback points to suboptimal and outdated blister and strip packaging designs. Multiple doctors requested patient education leaflets on bone health and proper use. Comparisons with competitors indicate a need to re-evaluate the current pricing strategy.</li>
                <li>• Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants. Feedback points to suboptimal and outdated blister and strip packaging designs. Multiple doctors requested patient education leaflets on bone health and proper use. Comparisons with competitors indicate a need to re-evaluate the current pricing strategy.</li>
              </ul>
            </div>
          </div>
        )}

        {activeDetailTab === 'faqs' && (
          <div className="bg-white rounded-lg shadow-sm">
            {[
              { question: 'Is Acmecal D suitable for Different Age Group?', count: 5 },
              { question: 'What is the mechanism of action of ACMECAL-D?', count: 4 },
              { question: 'Are there any excipients in ACMECAL-D that could cause allergies?', count: 3 },
              { question: 'Is ACMECAL-D available in sustained or extended release?', count: 3 },
              { question: 'Does ACMECAL-D require refrigeration?', count: 3 },
              { question: 'What is the bioavailability of ACMECAL-D?', count: 3 }
            ].map((faq, index) => (
              <div key={index} className="flex justify-between items-center p-4 border-b border-gray-200 last:border-b-0">
                <span className="text-gray-800">{faq.question}</span>
                <span className="bg-gray-800 text-white text-sm px-3 py-1 rounded-full">{faq.count}</span>
              </div>
            ))}
          </div>
        )}

        {activeDetailTab === 'recordings' && (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Region</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {[
                  { date: '12th May 2025', product: 'ACMECAL D', duration: '00:30:00', status: 'Processing', region: 'Maharashtra' },
                  { date: '12th May 2025', product: 'TelmiKind 250', duration: '00:30:00', status: 'Completed', region: 'Punjab' },
                  { date: '12th May 2025', product: 'ACMEVITA', duration: '00:30:00', status: 'Completed', region: 'Goa' },
                  { date: '12th May 2025', product: 'Zenocin Plus', duration: '00:30:00', status: 'Completed', region: 'UttarPradesh' },
                  { date: '12th May 2025', product: 'ACMECAL D', duration: '00:30:00', status: 'Completed', region: 'Madhya Pradesh' },
                  { date: '12th May 2025', product: 'ACMEVITA', duration: '00:30:00', status: 'Completed', region: 'Maharashtra' },
                  { date: '12th May 2025', product: 'ACMEVITA', duration: '00:30:00', status: 'Completed', region: 'Maharashtra' },
                ].map((record, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.product}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.duration}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        record.status === 'Completed' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.region}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <FileText className="w-4 h-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <User className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;