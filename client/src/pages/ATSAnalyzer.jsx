import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { X } from 'lucide-react';
import api from '../configs/api.js';
import ResumeUpload from '../components/ats/ResumeUpload';
import JobDescription from '../components/ats/JobDescription';
import AnalyzeButton from '../components/ats/AnalyzeButton';
import extractResumeText from '../utils/extractResumeText';
import MatchScore from '../components/ats/MatchScore';
import Matchedkeywords from '../components/ats/Matchedkeywords'
import MissingKeywords from '../components/ats/MissingKeywords';
import AnalysisSummary from '../components/ats/AnalysisSummary';
import KeywordSuggestions from '../components/ats/KeywordSuggestions';
import ResumeTips from '../components/ats/ResumeTips';
import ATSReport from '../components/ats/ATSReport';
import DownloadReportBtn from '../components/ats/DownloadReportBtn';


function ATSAnalyzer() {
    const { token } = useSelector(state => state.auth);

    const [loading, setLoading] = useState(false);
    const [resumeFile, setResumeFile] = useState(null);
    const [jobDetails, setJobDetails] = useState({
        jobTitle: '',
        companyName: '',
        description: ''
    });
    const [extractedText, setExtractedText] = useState('');
    const [analysisResult, setAnalysisResult] = useState(null);
    const [showResults, setShowResults] = useState(false);

    

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setShowResults(false);
            }
        };

        window.addEventListener('keydown', handleEscape);

        return () => {
            window.removeEventListener('keydown', handleEscape);
        };
    }, []);




    const handleAnalyze = async () => {
        if (!resumeFile) {
            toast.error('Please upload your resume first.');
            return;
        }

        if (!jobDetails.description.trim()) {
            toast.error('Please enter the job description');
            return;
        }

        try {
            setLoading(true);
            setAnalysisResult(null);

            const text = await extractResumeText(resumeFile);
            setExtractedText(text);

            const response = await api.post('/api/ai/analyze-resume-ats', {
                resumeText: text,
                resumeName: resumeFile.name,
                jobTitle: jobDetails.jobTitle,
                companyName: jobDetails.companyName,
                jobDescription: jobDetails.description
            },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setAnalysisResult(response.data.analysisResult);
            setShowResults(true);

            toast.success('Resume analysis completed successfully!');
        } catch (error) {
            toast.error(error.message || 'Failed to analyze resume.')
        } finally {
            setLoading(false);
        }
    }


    const downloadReport = () => {
        window.print();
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
                        onFileSelect={(file) => {
                            setResumeFile(file);
                            setExtractedText('');
                            setAnalysisResult(null);
                            setShowResults(false);
                        }}
                        onRemove={() => {
                            setResumeFile(null);
                            setExtractedText('');
                            setAnalysisResult(null);
                            setShowResults(false);
                        }}
                    />

                    <div className="mb-6">
                        <JobDescription
                            jobDetails={jobDetails}
                            setJobDetails={setJobDetails}
                        />
                    </div>

                    <AnalyzeButton
                        onAnalyze={handleAnalyze}
                        loading={loading}
                    />
                </div>
            </div>




            {/* ATS Results Modal */}
            {showResults && analysisResult && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-3 sm:p-6"
                    onClick={() => setShowResults(false)}>

                    <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-5 sm:p-8 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Modal Header */}
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                                    ATS Analysis Results
                                </h2>
                                <p className="text-sm text-slate-500 mt-1">
                                    Your resume analysis is ready.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowResults(false)}
                                className="p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
                                aria-label="Close results"
                            >
                                <X size={22} />
                            </button>
                        </div>

                        {/* Analysis Summary */}
                        <div className="space-y-6">

                            <AnalysisSummary
                                matchedPercentage={analysisResult.matchedPercentage}
                                matchedCount={analysisResult.matchedKeywords.length}
                                missingCount={analysisResult.missingKeywords.length}
                                strengths={analysisResult.strengths}
                                weaknesses={analysisResult.weaknesses}
                            />

                            {/* Match Score */}
                            <MatchScore
                                matchPercentage={analysisResult.matchedPercentage}
                            />

                            {/* Matched & Missing Keywords */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <Matchedkeywords
                                    keywords={analysisResult.matchedKeywords}
                                />

                                <MissingKeywords
                                    keywords={analysisResult.missingKeywords}
                                />
                            </div>

                            {/* Keyword Suggestions */}
                            <KeywordSuggestions
                                suggestions={analysisResult.suggestions}
                            />

                            {/* Resume Tips */}
                            <ResumeTips
                                tips={analysisResult.resumeTips}
                            />

                            {/* Download Report Button */}
                            <div className="flex justify-end print:hidden">
                                <DownloadReportBtn
                                    onDownload={downloadReport}
                                />
                            </div>

                        </div>

                    </div>
                </div>
            )}

            {/* ATS Analysis Report - Only for Printing */}
            {analysisResult && (
                <div className="hidden print:block">
                    <ATSReport
                        resumeFile={resumeFile}
                        jobDetails={jobDetails}
                        analysisResult={analysisResult}
                    />
                </div>
            )}

        </div>

    )
}

export default ATSAnalyzer
