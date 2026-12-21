// import { FileText, CheckCircle2, AlertCircle, Lightbulb } from 'lucide-react';

// function ATSReport({ resumeFile, jobDetails, analysisResult }) {
//   const reportDate = new Date().toLocaleDateString();

//   return (
//     <div id='ats-report'
//       className='bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm'
//     >

//       {/* header */}
//       <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-6">
//         <div>
//           <h2 className="text-2xl font-bold text-slate-900">
//             ATS Analysis Report
//           </h2>

//           <p className="text-sm text-slate-500 mt-1">
//             Resume analysis and job compatibility report
//           </p>
//         </div>

//         <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
//           <FileText className='size-7' />
//         </div>

//       </div>

//       {/* basic info */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
//         <div className="bg-slate-50 p-4 rounded-xl">
//           <p className="text-xs text-slate-500">Resume Name</p>
//           <p className="text-sm font-semibold text-slate-800 mt-1 break-all">
//             {resumeFile?.name || "Not available"}
//           </p>
//         </div>

//         <div className="bg-slate-50 p-4 rounded-xl">
//           <p className="text-xs text-slate-500">Analysis Date</p>
//           <p className="text-sm font-semibold text-slate-800 mt-1">
//             {reportDate}
//           </p>
//         </div>

//         <div className="bg-slate-50 p-4 rounded-xl">
//           <p className="text-xs text-slate-500">Job Title</p>
//           <p className="text-sm font-semibold text-slate-800 mt-1">
//             {jobDetails.jobTitle || 'Not specified'}
//           </p>
//         </div>

//         <div className="bg-slate-50 p-4 rounded-xl">
//           <p className="text-xs text-slate-500">Company</p>
//           <p className="text-sm font-semibold text-slate-800 mt-1">
//             {jobDetails.companyName || 'Not specified'}
//           </p>
//         </div>

//       </div>


//       {/* match score */}
//       <div className="mb-8 p-6 bg-blue-50 rounded-xl text-center">
//         <p className="text-sm font-medium text-blue-700">
//           Overall Keyword Match
//         </p>

//         <h3 className="text-4xl font-bold text-blue-900 mt-2">
//           {analysisResult.matchedPercentage}%
//         </h3>

//         <p className="text-xs text-blue-700 mt-2">
//           Based on keyword overlap with the job description.
//         </p>
//       </div>


//       {/* Matched Keywords */}
//       <div className="mb-8">

//         <div className="flex items-center gap-2 mb-4">
//           <CheckCircle2 className="size-5 text-emerald-600" />

//           <h3 className="text-lg font-semibold text-slate-900">
//             Matched Keywords ({analysisResult.matchedKeywords.length})
//           </h3>
//         </div>


//         <div className="flex flex-wrap gap-2">
//           {analysisResult.matchedKeywords.length > 0 ? (
//             analysisResult.matchedKeywords.map((keyword, index) => (
//               <span
//                 key={index}
//                 className="px-3 py-2 text-sm bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg"
//               >
//                 {keyword}
//               </span>
//             ))
//           ) : (
//             <p className="text-sm text-slate-500">
//               No matching keywords found.
//             </p>
//           )}
//         </div>

//       </div>


//       {/* Missing Keywords */}
//       <div className="mb-8">

//         <div className="flex items-center gap-2 mb-4">
//           <AlertCircle className="size-5 text-rose-600" />

//           <h3 className="text-lg font-semibold text-slate-900">
//             Missing Keywords ({analysisResult.missingKeywords.length})
//           </h3>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           {analysisResult.missingKeywords.length > 0 ? (
//             analysisResult.missingKeywords.map((keyword, index) => (
//               <span
//                 key={index}
//                 className="px-3 py-2 text-sm bg-rose-50 text-rose-700 border border-rose-100 rounded-lg"
//               >
//                 {keyword}
//               </span>
//             ))
//           ) : (
//             <p className="text-sm text-slate-500">
//               No missing keywords found.
//             </p>
//           )}
//         </div>

//       </div>

//       {/* Improvement Tips */}
//       <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">

//         <div className="flex items-center gap-2 mb-3">
//           <Lightbulb className="size-5 text-amber-600" />

//           <h3 className="font-semibold text-slate-900">
//             Resume Improvement Tips
//           </h3>
//         </div>

//         <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
//           <li>Include relevant missing keywords naturally where they accurately reflect your experience.</li>
//           <li>Use clear headings and simple resume formatting.</li>
//           <li>Highlight relevant skills and work experience.</li>
//           <li>Include measurable achievements wherever possible.</li>
//         </ul>

//       </div>

//       {/* Disclaimer */}
//       <div className="border-t border-slate-200 mt-8 pt-5">
//         <p className="text-xs text-slate-500 leading-relaxed">
//           Note: This report evaluates keyword overlap between your resume
//           and the supplied job description. It is not an actual ATS
//           screening result or a guarantee of selection.
//         </p>
//       </div>
//     </div>
//   )
// }

// export default ATSReport


import {
FileText,
CheckCircle2,
AlertCircle,
Lightbulb,
TrendingUp,
AlertTriangle
} from 'lucide-react';

function ATSReport({ resumeFile, jobDetails = {}, analysisResult = {} }) {

const reportDate = new Date().toLocaleDateString();

const {
matchedPercentage = 0,
matchedKeywords = [],
missingKeywords = [],
strengths = [],
weaknesses = [],
suggestions = [],
formattingIssues = [],
resumeTips = []
} = analysisResult;

const renderList = (items, emptyMessage) => (
items.length > 0 ? (
<ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
{items.map((item, index) => (
<li key={index}>{item}\</li>
))}
</ul>
) : (
<p className="text-sm text-slate-500">{emptyMessage}</p>
)
);

return (
<div    id='ats-report'    className='bg-white border border-slate-200 rounded-2xl p-6 sm\:p-8 shadow-sm'  >


  {/* Header */}
  <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-6">
    <div>
      <h2 className="text-2xl font-bold text-slate-900">
        ATS Analysis Report
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        AI-powered resume analysis and job compatibility report
      </p>
    </div>

    <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
      <FileText className='size-7' />
    </div>
  </div>

  {/* Basic Information */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

    <div className="bg-slate-50 p-4 rounded-xl">
      <p className="text-xs text-slate-500">Resume Name</p>
      <p className="text-sm font-semibold text-slate-800 mt-1 break-all">
        {resumeFile?.name || "Not available"}
      </p>
    </div>

    <div className="bg-slate-50 p-4 rounded-xl">
      <p className="text-xs text-slate-500">Analysis Date</p>
      <p className="text-sm font-semibold text-slate-800 mt-1">
        {reportDate}
      </p>
    </div>

    <div className="bg-slate-50 p-4 rounded-xl">
      <p className="text-xs text-slate-500">Job Title</p>
      <p className="text-sm font-semibold text-slate-800 mt-1">
        {jobDetails.jobTitle || 'Not specified'}
      </p>
    </div>

    <div className="bg-slate-50 p-4 rounded-xl">
      <p className="text-xs text-slate-500">Company</p>
      <p className="text-sm font-semibold text-slate-800 mt-1">
        {jobDetails.companyName || 'Not specified'}
      </p>
    </div>

  </div>

  {/* Match Score */}
  <div className="mb-8 p-6 bg-blue-50 rounded-xl text-center">

    <p className="text-sm font-medium text-blue-700">
      Overall Resume Match
    </p>

    <h3 className="text-4xl font-bold text-blue-900 mt-2">
      {matchedPercentage}%
    </h3>

    <p className="text-xs text-blue-700 mt-2">
      AI-estimated compatibility with the supplied job description.
    </p>

  </div>

  {/* Matched Keywords */}
  <div className="mb-8">

    <div className="flex items-center gap-2 mb-4">
      <CheckCircle2 className="size-5 text-emerald-600" />

      <h3 className="text-lg font-semibold text-slate-900">
        Matched Keywords ({matchedKeywords.length})
      </h3>
    </div>

    <div className="flex flex-wrap gap-2">
      {matchedKeywords.length > 0 ? (
        matchedKeywords.map((keyword, index) => (
          <span
            key={index}
            className="px-3 py-2 text-sm bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg"
          >
            {keyword}
          </span>
        ))
      ) : (
        <p className="text-sm text-slate-500">
          No matching keywords found.
        </p>
      )}
    </div>

  </div>

  {/* Missing Keywords */}
  <div className="mb-8">

    <div className="flex items-center gap-2 mb-4">
      <AlertCircle className="size-5 text-rose-600" />

      <h3 className="text-lg font-semibold text-slate-900">
        Missing Keywords ({missingKeywords.length})
      </h3>
    </div>

    <div className="flex flex-wrap gap-2">
      {missingKeywords.length > 0 ? (
        missingKeywords.map((keyword, index) => (
          <span
            key={index}
            className="px-3 py-2 text-sm bg-rose-50 text-rose-700 border border-rose-100 rounded-lg"
          >
            {keyword}
          </span>
        ))
      ) : (
        <p className="text-sm text-slate-500">
          No missing keywords identified.
        </p>
      )}
    </div>

  </div>

  {/* Strengths */}
  <div className="mb-8">

    <div className="flex items-center gap-2 mb-4">
      <TrendingUp className="size-5 text-emerald-600" />

      <h3 className="text-lg font-semibold text-slate-900">
        Resume Strengths
      </h3>
    </div>

    {renderList(strengths, 'No specific strengths identified.')}

  </div>

  {/* Weaknesses */}
  <div className="mb-8">

    <div className="flex items-center gap-2 mb-4">
      <AlertTriangle className="size-5 text-amber-600" />

      <h3 className="text-lg font-semibold text-slate-900">
        Areas for Improvement
      </h3>
    </div>

    {renderList(weaknesses, 'No specific weaknesses identified.')}

  </div>

  {/* AI Suggestions */}
  <div className="mb-8">

    <div className="flex items-center gap-2 mb-4">
      <Lightbulb className="size-5 text-blue-600" />

      <h3 className="text-lg font-semibold text-slate-900">
        AI Improvement Suggestions
      </h3>
    </div>

    {renderList(suggestions, 'No additional suggestions available.')}

  </div>

  {/* Formatting Issues */}
  <div className="mb-8">

    <div className="flex items-center gap-2 mb-4">
      <FileText className="size-5 text-rose-600" />

      <h3 className="text-lg font-semibold text-slate-900">
        Formatting Issues
      </h3>
    </div>

    {renderList(formattingIssues, 'No formatting issues identified.')}

  </div>

  {/* Resume Tips */}
  <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">

    <div className="flex items-center gap-2 mb-3">
      <Lightbulb className="size-5 text-amber-600" />

      <h3 className="font-semibold text-slate-900">
        Resume Improvement Tips
      </h3>
    </div>

    {renderList(resumeTips, 'No additional resume tips available.')}

  </div>

  {/* Disclaimer */}
  <div className="border-t border-slate-200 mt-8 pt-5">

    <p className="text-xs text-slate-500 leading-relaxed">
      Note: This report contains AI-generated estimates and recommendations
      based on the uploaded resume and supplied job description. The match
      percentage is not an actual ATS screening result and does not guarantee
      shortlisting, interview selection, or employment.
    </p>

  </div>

</div>


);
}

export default ATSReport;
