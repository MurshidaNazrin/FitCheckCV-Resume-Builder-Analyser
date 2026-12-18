import React,{useState} from 'react';
import toast from 'react-hot-toast';
import ResumeUpload from '../components/ats/ResumeUpload';
import JobDescription from '../components/ats/JobDescription';
import AnalyzeButton from '../components/ats/AnalyzeButton';
import extractResumeText from '../utils/extractResumeText';
import ResumePreview from '../components/ats/ResumePreview';
import analyzeResume from '../utils/analyzeResume';


function ATSAnalyzer() {
  const [loading, setLoading] = useState(false);
  const [resumeFile, setResumeFile] = useState(null); 
  const [jobDetails, setJobDetails] = useState({
    jobTitle: '',
    companyName: '',
    description: ''
}); 
const [extractedText, setExtractedText] = useState('');
const [analysisResult, setAnalysisResult] = useState(null);


const handleAnalyze = async()=> {
    if(!resumeFile){
        toast.error('Please upload your resume first.');
        return;
    }

    if(!jobDetails.description.trim()){
        toast.error('Please enter the job description');
        return;
    }

    try {
     setLoading(true); 

    const text = await extractResumeText(resumeFile);
    setExtractedText(text);
    // console.log('extracted tesxt:', text);
    
    const result = analyzeResume(text, jobDetails.description);

    setAnalysisResult(result);
    console.log('analysis Result:', result);
    
    toast.success('Resume analysis completed successfully!'); 
    } catch (error) {
        toast.error(error.message ||'Failed to analyze resume.')
    }finally{
        setLoading(false);
    }
}
    return (
        <div className='min-h-screen bg-slate-50/70 text-slate-800'>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                <div className="mb-8">

                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        ATS Resume Analyzer
                    </h1>

                    <p className="text-sm text-slate-500 mt-2">
                        Analyze Your resume and check how well it matches your target job description.
                    </p>

                    <ResumeUpload 
                       file={resumeFile}
                       onFileSelect={setResumeFile}
                       onRemove={()=> setResumeFile(null)}
                    />

                    <div className="mb-6">
                        <JobDescription 
                        jobDetails={jobDetails}
                        setJobDetails={setJobDetails}
                        />
                    </div>

                    <AnalyzeButton 
                      onAnalyze={handleAnalyze}
                      jobDetails = {loading}
                    />

                    {extractedText && (
                        <ResumePreview extractedText = {extractedText} />
                    )}  
                </div>
            </div>

        </div>
    )
}

export default ATSAnalyzer
