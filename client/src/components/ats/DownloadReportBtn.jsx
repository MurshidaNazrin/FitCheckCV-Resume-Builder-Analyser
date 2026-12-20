import { Download } from 'lucide-react';

function DownloadReportBtn({onDownload }) {
  return (
    <button type='button' onClick={onDownload} 
            className='inline-flex items-center gap-2 px-5 py-3 bg-blue-600
            hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors
            shadow-sm'
    >
        <Download className='size-4'/>
    </button>
  )
}

export default DownloadReportBtn
