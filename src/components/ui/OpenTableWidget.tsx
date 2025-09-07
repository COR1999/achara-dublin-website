'use client';

import { useEffect } from 'react';

interface OpenTableWidgetProps {
  restaurantId?: string;
  theme?: 'standard' | 'wide';
  language?: string;
  className?: string;
}

export default function OpenTableWidget({ 
  restaurantId = "your-restaurant-id", 
  theme = "standard",
  language = "en-IE",
  className = ""
}: OpenTableWidgetProps) {
  
  useEffect(() => {
    // Load OpenTable script
    const script = document.createElement('script');
    script.src = 'https://www.opentable.com/widget/reservation/loader?rid=' + restaurantId + '&type=' + theme + '&language=' + language;
    script.async = true;
    
    // Append to head
    document.head.appendChild(script);
    
    return () => {
      // Cleanup script on unmount
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [restaurantId, theme, language]);

  return (
    <div className={`opentable-widget ${className}`}>
      {/* OpenTable widget will be injected here */}
      <div 
        id="OT_widget" 
        data-ot-rid={restaurantId}
        data-ot-type={theme}
        data-ot-lang={language}
        className="bg-white rounded-lg overflow-hidden"
      >
        {/* Fallback content while loading */}
        <div className="bg-gray-100 rounded-lg p-6 text-center min-h-[300px] flex flex-col justify-center">
          <div className="text-4xl mb-4">📅</div>
          <p className="text-lg font-semibold mb-2">OpenTable Reservation System</p>
          <p className="text-sm text-gray-600 mb-4">
            Loading interactive booking widget...
          </p>
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded mb-3"></div>
            <div className="h-8 bg-gray-300 rounded mb-3"></div>
            <div className="h-10 bg-red-600 rounded"></div>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            If the widget doesn&apos;t load, please call us directly at +353 1 234 5678
          </p>
        </div>
      </div>
      
      <div className="mt-4 text-center">
        <a 
          href={`https://www.opentable.com/restref/client/?rid=${restaurantId}&lang=${language}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-medium text-sm transition-colors"
        >
          Book on OpenTable
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </div>
  );
}