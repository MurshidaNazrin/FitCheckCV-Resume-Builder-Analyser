import { Target, TrendingUp } from 'lucide-react';

function MatchScore({ matchPercentage }) {
  const score = Math.min(100, Math.max(0, Number(matchPercentage) || 0));

  const getScoreColor = () => {
    if (score >= 75) return 'text-emerald-600';
    if (score >= 50) return 'text-amber-500';
    return 'text-red-500';
  };

  const getProgressColor = () => {
    if (score >= 75) return 'bg-emerald-500';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-red-500';
  };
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
            AI estimated resume match with the job description.
          </p>
        </div>

      </div>

      <div className="flex items-center justify-between mb-3">
        <div>
          <p className={`text-4xl font-bold ${getScoreColor()}`}>
            {score}%
          </p>

          <p className="text-sm text-slate-500 mt-1">
            Estimated Match
          </p>
        </div>

        <div className='p-4 bg-slate-50 rounded-full'>
          <TrendingUp className={`size-7 ${getScoreColor()}`} />
        </div>

      </div>

      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="AI estimated resume match score"
      >
        <div className={`h-full rounded-full transition-all duration-700 ${getProgressColor()}`}
          style={{ width: `${score}%` }}
        />


      </div>

      <p className="text-xs text-slate-400 mt-3">
        This is an AI-generated estimate based on resume relevance
        and job requirements. It does not guarantee an actual ATS ranking.
      </p>

    </div>
  );
}

export default MatchScore
