import { ArrowRight, Lightbulb } from 'lucide-react'


function KeywordSuggestions({ suggestions = [] }) {
  return (
    <div className='bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm'>

        <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
                <Lightbulb className='size-5'/>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-slate-900">
                    AI Improvement Suggestions
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                    Personalized recommendations to improve your resume.
                </p>
            </div>
        </div>


        {suggestions.length > 0 ? (
            <div className="space-y-3">
                {suggestions.map((suggestion, index) => (
                    <div 
                        key={index}
                        className='flex items-start gap-3 p-4 bg-amber-50/70 border border-amber-100 rounded-xl'
                        >
                           <ArrowRight  className='size-4 text-amber-600 mt-1 shrink-0'/> 

                           
                            <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                                {suggestion}
                            </p>
                           
                        </div>
                ))}
            </div>
        ):(
            <p className="text-sm text-emerald-600 text-center py-5">
                No additional improvement suggestions available.
            </p>
        )}

        <p className="text-xs text-slate-500 mt-5">
             Follow suggestions that genuinely reflect your skills,
            qualifications and experience.
        </p>
      
    </div>
  );
}

export default KeywordSuggestions
