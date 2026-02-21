import React from 'react';
import { ArrowLeft, Search, BusFront, TrainFront } from 'lucide-react';
import { transitData } from '../data/transitData';

const TransitList = () => {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white sticky top-0 z-10">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">Transit</h1>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Search className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {transitData.map((item) => (
          <div
            key={item.id}
            className="flex items-center px-4 py-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            {/* Icon */}
            <div className={`w-10 h-10 min-w-10 min-h-10 rounded-full flex items-center justify-center text-white mr-4 shadow-sm ${item.color}`}>
              {item.type === 'subway' ? (
                <TrainFront className="w-5 h-5" />
              ) : (
                <BusFront className="w-5 h-5" />
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0 pr-4">
              <h2 className="font-bold text-gray-900 text-base truncate">{item.name}</h2>
              <p className="text-sm text-gray-500 truncate">{item.destination}</p>
            </div>

            {/* Status */}
            <div className="flex flex-col items-end shrink-0">
              <span className={`font-bold text-base ${item.status === 'Delayed' ? 'text-red-500' : 'text-gray-900'}`}>
                {item.time}
              </span>
              <span className={`text-xs font-medium ${item.status === 'Delayed' ? 'text-red-500' : 'text-green-600'}`}>
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransitList;
