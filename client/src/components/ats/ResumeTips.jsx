import { Lightbulb } from 'lucide-react';

function ResumeTips({ tips = [] }) {
  return (
    <div className='bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm'>

      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
          <Lightbulb className='size-5' />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Resume Improvement Tips
          </h2>

          <p className="text-sm text-slate-500 mt-0.5">
            AI-generated tips to make your resume more effective and ATS-friendly.
          </p>
        </div>
      </div>

      <div className="space-y-4">

        {tips.length > 0 ? (
          tips.map((tip, index) => (
            <div
              key={index}
              className='flex items-start gap-4 p-4 bg-slate-50 rounded-xl'
            >
              <div className="p-2 bg-white rounded-lg text-blue-600">
                <Lightbulb className='size-5' />
              </div>

              <div>
                <h3 className='text-sm font-semibold text-slate-800'>
                  Tip {index + 1}
                </h3>

                <p className="text-sm text-slate-600 mt-1">
                  {tip}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-500">
            No resume improvement tips available.
          </p>
        )}

      </div>
    </div>
  );
}

export default ResumeTips;