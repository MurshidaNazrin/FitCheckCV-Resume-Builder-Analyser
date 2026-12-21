import {
    CheckCircle2,
    AlertCircle,
    TrendingUp,
    ThumbsUp,
    AlertTriangle
} from "lucide-react";

function AnalysisSummary({
    matchedPercentage,
    matchedCount,
    missingCount,
    strengths = [],
    weaknesses = []
}) {

    const getStatus = () => {
        if (matchedPercentage >= 75) {
            return {
                title: 'Excellent Match',
                description: 'Your resume aligns well with the requirements of the job description.',
                color: 'emerald'
            };
        }

        if (matchedPercentage >= 50) {
            return {
                title: 'Good Match',
                description: 'Your resume has a reasonable match, but some improvements are needed.',
                color: 'amber'
            };
        }

        return {
            title: 'Needs Improvement',
            description: 'Your resume needs more alignment with the job requirements.',
            color: 'rose'
        };
    };

    const status = getStatus();

    const statusStyles = {
        emerald: 'bg-emerald-50 border-emerald-100 text-emerald-700',
        amber: 'bg-amber-50 border-amber-100 text-amber-700',
        rose: 'bg-rose-50 border-rose-100 text-rose-700'
    };

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">

            {/* Header */}
            <div className="flex items-center gap-3 mb-7">

                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                    <TrendingUp className="size-5" />
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                        Analysis Summary
                    </h2>

                    <p className="text-sm text-slate-500 mt-0.5">
                        Overview of your AI-powered resume analysis.
                    </p>
                </div>

            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                {/* Overall Status */}
                <div className={`border rounded-xl p-5 ${statusStyles[status.color]}`}>

                    <p className="text-sm font-medium opacity-80">
                        Overall Status
                    </p>

                    <h3 className="text-xl font-bold mt-3">
                        {status.title}
                    </h3>

                    <p className="text-xs mt-2 leading-5 opacity-80">
                        {status.description}
                    </p>

                </div>

                {/* Matched Keywords */}
                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5">

                    <div className="flex items-center gap-2 text-emerald-600">
                        <CheckCircle2 className="size-5 shrink-0" />

                        <p className="text-sm font-medium">
                            Matched Keywords
                        </p>
                    </div>

                    <h3 className="text-3xl font-bold text-emerald-700 mt-4">
                        {matchedCount}
                    </h3>

                    <p className="text-xs text-emerald-600 mt-1">
                        Relevant matches identified
                    </p>

                </div>

                {/* Missing Keywords */}
                <div className="bg-rose-50 border border-rose-100 rounded-xl p-5">

                    <div className="flex items-center gap-2 text-rose-600">
                        <AlertCircle className="size-5 shrink-0" />

                        <p className="text-sm font-medium">
                            Missing Keywords
                        </p>
                    </div>

                    <h3 className="text-3xl font-bold text-rose-700 mt-4">
                        {missingCount}
                    </h3>

                    <p className="text-xs text-rose-600 mt-1">
                        Relevant requirements not identified
                    </p>

                </div>

            </div>

            {/* Strengths and Weaknesses */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">

                {/* Resume Strengths */}
                <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-5 sm:p-6 min-w-0">

                    <div className="flex items-center gap-2 mb-5">

                        <ThumbsUp className="size-5 text-emerald-600 shrink-0" />

                        <h3 className="font-semibold text-emerald-800">
                            Resume Strengths
                        </h3>

                        <span className="ml-auto text-xs font-medium bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">
                            {strengths.length}
                        </span>

                    </div>

                    {strengths.length > 0 ? (
                        <ul className="space-y-4">

                            {strengths.map((item, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-3 text-sm text-slate-700 leading-6"
                                >
                                    <CheckCircle2 className="size-4 shrink-0 text-emerald-600 mt-1" />

                                    <span className="break-word min-w-0">
                                        {item}
                                    </span>
                                </li>
                            ))}

                        </ul>
                    ) : (
                        <p className="text-sm text-slate-500">
                            No specific strengths identified.
                        </p>
                    )}

                </div>

                {/* Areas to Improve */}
                <div className="bg-amber-50/60 border border-amber-100 rounded-xl p-5 sm:p-6 min-w-0">

                    <div className="flex items-center gap-2 mb-5">

                        <AlertTriangle className="size-5 text-amber-600 shrink-0" />

                        <h3 className="font-semibold text-amber-800">
                            Areas to Improve
                        </h3>

                        <span className="ml-auto text-xs font-medium bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full">
                            {weaknesses.length}
                        </span>

                    </div>

                    {weaknesses.length > 0 ? (
                        <ul className="space-y-4">

                            {weaknesses.map((item, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-3 text-sm text-slate-700 leading-6"
                                >
                                    <AlertCircle className="size-4 shrink-0 text-amber-600 mt-1" />

                                    <span className="break-word min-w-0">
                                        {item}
                                    </span>
                                </li>
                            ))}

                        </ul>
                    ) : (
                        <p className="text-sm text-slate-500">
                            No major weaknesses identified.
                        </p>
                    )}

                </div>

            </div>

        </div>
    );
}

export default AnalysisSummary;