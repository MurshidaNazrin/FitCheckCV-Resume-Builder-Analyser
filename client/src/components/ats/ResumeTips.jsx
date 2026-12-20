import {Lightbulb,FileText,BriefcaseBusiness,Target,Zap,TrendingUp} from 'lucide-react';


const tips = [
    {
        icon: Target,
        title: 'Optimize Keywords',
        description: 'Include relevent keywords from the job description naturally in your resume.'
    },

     {
        icon: FileText,
        title: 'Use Simple Formatting',
        description: 'Choose a clean layout with standard headings and avoid complex tables or graphics.'
    },

     {
        icon: BriefcaseBusiness,
        title: 'Highlight Relevent Experience',
        description: 'Focus on responsibilities and experience related to your target job.'
    },

     {
        icon: Zap,
        title: 'Use Strong Action verbs',
        description: 'Start your achievements with actuin verbs such as Developed, Designed and Implementes.'
    },

     {
        icon: TrendingUp,
        title: 'Add Measurable Achievements',
        description: 'Include numbers and measurable results wherever they accurately represent your work.'
    },
]


function ResumeTips() {
  return (
    <div className='bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm'>
      <div className="flex items-center gap-3 mb-6">  
       <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
          <Lightbulb className='size-5'/>
        </div> 

        <div>
            <h2 className="text-lg font-semibold text-slate-900">
                Resume Improvement Tips
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
                Tips to make your resume more effective and ATS-friendly.
            </p>
        </div>
    </div>

    <div className="space-y-4">
        {tips.map((tip, index) => {
            const Icon = tip.icon;

            return(
               <div key={index} className='flex items-start gap-4 p-4 bg-slate-50 rounded-xl'>
                <div className="p-2 bg-white rounded-lg text-blue-600">
                    <Icon className='size-5'/>
                </div>

                <div>
                    <h3 className='text-sm font-semibold text-slate-800'>
                        {tip.title}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                        {tip.description}
                    </p>
                </div>
               </div>
            );
        })}
    </div>
  </div>  
    
  );
}

export default ResumeTips
