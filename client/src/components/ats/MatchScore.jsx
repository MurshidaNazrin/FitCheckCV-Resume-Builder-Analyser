import { Target, TrendingUp } from 'lucide-react';

function MatchScore({ matchPercentage}) {

    const getScoreColor = ()=>{
        if(matchPercentage >= 75) return 'text-emerald-600';
        if(matchPercentage >= 50 && matchPercentage < 75) return 'text-amber-500';
        return 'text-red-500'; 
    };

    const getProgressColor = () =>{
        if(matchPercentage >= 75) return 'bg-emerald-500';
        if(matchPercentage >= 50) return 'bg-amber-500';
        return 'bg-red-500';
    }
  return (
    <div className='bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm'>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-blue-50 text-[#31adcd] rounded-xl">
            <Target className="size-5" />
        </div>

        <div>
            <h2 className="text-lg font-semibold text-slate-900">
                ATS Match Score
            </h2>

            <p className="text-sm text-slate-500 mt-0.5">
                Resume keyword match with the job description.
            </p>
        </div>

      </div>

      <div className="flex items-center justify-between mb-3">
        <div>
            <p className={`text-4xl font-bold ${getScoreColor()}`}>
                {matchPercentage}%
            </p>

            <p className="text-sm text-slate-500 mt-1">
                Keyword Match
            </p>
        </div>

        <div className='p-4 bg-slate-50 rounded-full'>
            <TrendingUp  className={`size-7 ${getScoreColor()}`}/>
        </div>

      </div>

      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ${getProgressColor()}`}
             style={{ width: `${matchPercentage}%`}}
        />


      </div>

      <p className="text-xs text-slate-400 mt-3">
        This score represents keyword overlap, not a guaranteed ATS ranking.
      </p>

    </div>
  );
}

export default MatchScore
