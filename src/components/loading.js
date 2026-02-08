import React from 'react';

const Loading = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100 bg-opacity-50 z-50">
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-4 border-t-4 border-t-[#49a49a] border-gray-300 rounded-full animate-spin"></div>
        <p className="mt-4 text-[#49a49a] font-semibold text-lg">Loading...</p>
      </div>
    </div>
  );
}

export default Loading;
