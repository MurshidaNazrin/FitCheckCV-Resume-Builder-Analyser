import { Download } from 'lucide-react';

function DownloadReportBtn({ onDownload }) {
  return (
    <button type='button' onClick={onDownload}
      className='inline-flex items-center gap-2 px-5 py-3 bg-[#1e8fab]
            hover:bg-[#14819c] text-white text-sm font-semibold rounded-xl transition-colors
            shadow-sm'
    >
      <Download className='size-4' />
      Analyze Report
    </button>
  )
}

export default DownloadReportBtn
