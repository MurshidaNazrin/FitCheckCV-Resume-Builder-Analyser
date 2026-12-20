import { ArrowRight, Lightbulb } from 'lucide-react'


function KeywordSuggestions({ keywords }) {
  return (
    <div className='bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm'>

        <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
                <Lightbulb className='size-5'/>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-slate-900">
                    Keword Suggestions
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                    Suggestions to improve your resume's keyword match.
                </p>
            </div>
        </div>


        {keywords.length > 0 ? (
            <div className="space-y-3">
                {keywords.map((keyword, index) => (
                    <div 
                        key={index}
                        className='flex items-start gap-3 p-4 bg-amber-50/70 border border-amber-100 rounded-xl'
                        >
                           <ArrowRight  className='size-4 text-amber-600 mt-1 shrink-0'/> 

                           <div>
                            <h3 className="text-sm font-semibold text-slate-800">
                                {keyword}
                            </h3>

                            <p className="text-sm text-slate-600 mt-1">
                                If this skill or experience is relevant to your background,
                                consider including it naturally in your resume.
                            </p>
                           </div>
                        </div>
                ))}
            </div>
        ):(
            <p className="text-sm text-emerald-600 text-center py-5">
                Great! No missing keywords to suggest.
            </p>
        )}

        <p className="text-xs text-slate-500 mt-5">
            Only include skills and experience that you genuinely have.
        </p>
      
    </div>
  )
}

export default KeywordSuggestions
