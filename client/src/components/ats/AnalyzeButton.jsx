import { LoaderCircle, Sparkles } from 'lucide-react';


function AnalyzeButton({ onAnalyze, loading }) {
    return (
        <div className='mt-8'>
            <button
                onClick={onAnalyze}
                disabled={loading}
                className='w-full flex items-center justify-center gap-2 bg-[#1e8fab] hover:bg-[#14819c]
                  text-white font-medium py-3 px-5 rounded-xl transition-all duration-200 disabled:opacity-60
                  disabled:cursor-not-allowed'
            >
                {loading ? (
                    <>
                        <LoaderCircle className='size-5 animate-spin' />
                        Analyzing Resume...
                    </>
                ) : (
                    <>
                        <Sparkles className='size-5' />
                        Analyze Resume
                    </>
                )}
            </button>

            <p className="text-xs text-center text-slate-500 mt-3">
                Get an AI-powered analysis of your resume against the job description.
            </p>
        </div>
    );
};

export default AnalyzeButton
