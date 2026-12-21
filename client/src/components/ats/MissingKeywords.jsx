import { AlertCircle, Tags } from "lucide-react"

function MissingKeywords({ keywords = [] }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
            <AlertCircle className="size-5"/>
        </div>

        <div>
            <h2 className="text-lg font-semibold text-slate-900">
                Missing Keywords
            </h2>

            <p className="text-sm text-slate-500 mt-0.5">
                 Relevant skills and requirements not identified in your resume.
            </p>
        </div>

        <span className="ml-auto text-sm font-semibold text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
            {keywords.length}
        </span>
      </div>

      {keywords.length > 0 ? (
        <div className="flex flex-wrap gap-2">
            {keywords.map((keyword, index)=>(
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-rose-50 text-rose-700 border border-rose-100 
                    rounded-lg text-sm font-medium">
                        <Tags className="size-3.5"/>
                        {keyword}
                    </span>
            ))}
        </div>
      ):(
        <p className="text-sm text-slate-500 text-center py-5">
            Great! No relevant missing keywords identified.
        </p>
      )}
    </div>
  );
}

export default MissingKeywords
