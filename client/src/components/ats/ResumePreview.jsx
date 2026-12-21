import { useState } from 'react';
import { FileText, ChevronUp, ChevronDown } from 'lucide-react';

function ResumePreview({ extractedText = '' }) {
  const [showFullText, setShowFullText] = useState(false);

  const previewText = showFullText
    ? extractedText
    : extractedText.slice(0, 1200);

  return (
    <div className='bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm mt-6'>

      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 bg-blue-50 text-[#31adcd] rounded-xl">
          <FileText className='size-5' />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Extracted Resume Text
          </h2>

          <p className='text-sm text-slate-500 mt-0.5'>
            Review the text extracted from your uploaded resume.
          </p>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">

        {extractedText ? (
          <pre className='whitespace-pre-wrap break-words text-sm text-slate-700 font-sans leading-7'>
            {previewText}
            {!showFullText && extractedText.length > 1200 && '...'}
          </pre>
        ) : (
          <p className="text-sm text-slate-500">
            Extracted resume text will appear here after uploading your resume.
          </p>
        )}

      </div>

      {extractedText.length > 1200 && (
        <button
          type='button'
          onClick={() => setShowFullText(prev => !prev)}
          className='flex items-center gap-2 text-sm text-[#1e8eab] hover:text-[#14819c] font-medium mt-4'
        >
          {showFullText ? (
            <>
              Show Less
              <ChevronUp className='size-4' />
            </>
          ) : (
            <>
              Show More
              <ChevronDown className='size-4' />
            </>
          )}
        </button>
      )}

    </div>
  );
}

export default ResumePreview;