import { BriefcaseBusiness, Building2, FileText, X } from 'lucide-react'
import React from 'react'

function JobDescription({ jobDetails, setJobDetails }) {

  const handleChange=(e)=>{
    const {name,value} = e.target;

    setJobDetails(prev => ({
      ...prev, [name]: value
    }));
  };


  const handleClear=()=>{
    setJobDetails({
      jobTitle: '',
      companyName: '',
      description: ''
    });
  };

  return (
    <div className='bg-white border border-slate-200 rounded-2xl p-6 mt-6 sm:p-8 shadow-sm'>

      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-blue-50 text-[#31adcd] rounded-xl">
          <BriefcaseBusiness className='size-5' />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">Job Description</h2>

          <p className="text-sm text-slate-500 mt-0.5">
            Add your target job details for a more accurate analysis.
          </p>
        </div>

      </div>


      {/* ----- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">

        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>
            Job Title
          </label>

          <div className="relative">
            <BriefcaseBusiness className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400' />

            <input type="text" name='jobTitle' value={jobDetails.jobTitle}
              onChange={handleChange} 
              placeholder='e.g. Frontend Developer' className='w-full pl-10 pr-4 py-3 text-sm border border-slate-200 
             rounded-lg outline-none focus:border-[#31adcd] focus:ring-3 focus:ring-blue-500/10 transition-al'
            />

          </div>
        </div>


        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>
            Company Name
            <span className="text-slate-400 font-normal ml-1">(Optional)</span>
          </label>

          <div className="relative">
            <Building2 className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400' />

            <input type="text" name="companyName" value={jobDetails.companyName}
              onChange={handleChange}
              placeholder='e.g. Google' className='w-full pl-10 pr-4 py-3 text-sm border border-slate-200 
             rounded-lg outline-none focus:border-[#31adcd] focus:ring-3 focus:ring-blue-500/10 transition-al'
            />
          </div>
        </div>
      </div>



      <div className="flex items-center justify-between mb-2">
        <label className="block text-sm font-medium text-slate-700">Job Description</label>

        {jobDetails.description && (
          <button type='button'
             onClick={handleClear}
            className='flex items-center gap-1 text-xs text-slate-500 hover:text-red-500 transition-colors cursor-pointer'
          >
            <X className="size-3.5" />
            Clear
          </button>
        )}
      </div>

      <textarea
        name="description"
        value={jobDetails.description}
        onChange={handleChange}
        rows={7}
        maxLength={10000}
        placeholder="Paste the job description here...

Example:
We are looking for a Frontend Developer with experience in React.js, JavaScript, HTML, CSS and Tailwind CSS.

Requirements:
• Strong knowledge of React.js
• Experience with REST APIs
• Understanding of responsive design
• Knowledge of Git and GitHub"
        className="w-full px-4 py-3 text-sm text-slate-700 border border-slate-200 rounded-xl outline-none resize-y focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 transition-all placeholder:text-slate-400"
      />


      <div className='flex items-center justify-between mt-2'>
        <p className="text-xs text-slate-400">
          <FileText className='inline size-3.5 mr-1'/>
          Paste the complete job description for better keyword matching.
        </p>

        <p className="text-xs text-slate-400">
          {jobDetails.description.length.toLocaleString()} / 10,000
        </p>
      </div>
    </div>
  )
}

export default JobDescription
