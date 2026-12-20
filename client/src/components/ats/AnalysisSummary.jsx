import { CheckCircle2, AlertCircle, TrendingUp } from "lucide-react"

function AnalysisSummary({matchedPercentage, matchedCount, missingCount}) {
    const getStatus = ()=> {
        if(matchedPercentage >= 75) {
            return {
                title: 'Excellent Match',
                description: 'Your resume matches many of the keywords in the job description.',
                color: 'emerald'
            };
        }

        if(matchedPercentage >= 50){
            return {
                title: 'Good Match',
                description: 'Your resume has a reasonable keyword match, but there is room for improvement.',
                color: 'amber'
            };
        }


        return {
            title: 'Needs Improvement',
            description: 'Your resume is missing several keywords from the job description.',
            color: 'rose'
        };
    };

    const status = getStatus();


  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                <TrendingUp className="size-5"/>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-slate-900">
                    Analysis Summary
                </h2>

                <p className="text-sm text-slate-500 mt-0.5">
                    Overview of your resume analysis.
                </p>
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            <div className="bg-slate-50 rounded-xl p-5">
                <p className="text-sm text-slate-500">Overall Status</p>
                <h3 className="text-lg font-bold text-slate-900 mt-2">
                    {status.title}
                </h3>
                <p className="text-xs text-slate-500 mt-2">
                    {status.description}
                </p>
            </div>

            <div className="bg-emerald-50 rounded-xl p-5">
                <div className="flex items-center gap-2 text-emerald-600">
                    <CheckCircle2 className="size-5"/>
                    <p className="text-sm font-medium">Matched Keywords</p>
                    <h3 className="text-3xl font-bold text-emerald-700 mt-3">
                        {matchedCount}
                    </h3>
                </div>

                <div className="bg-rose-50 rounded-xl p-5">
                    <div className="flex items-center gap-2 text-rose-600">
                        <AlertCircle className="size-5"/>
                        <p className="text-sm font-medium">Missing Keywords</p>
                    </div>

                    <h3 className="text-3xl font-bold text-rose-700 mt-3">
                        {missingCount}
                    </h3>
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default AnalysisSummary
