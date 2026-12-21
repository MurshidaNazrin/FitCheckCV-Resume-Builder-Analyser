import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import api from '../configs/api.js';
import ResumeUpload from '../components/ats/ResumeUpload';
import JobDescription from '../components/ats/JobDescription';
import AnalyzeButton from '../components/ats/AnalyzeButton';
import extractResumeText from '../utils/extractResumeText';
import ResumePreview from '../components/ats/ResumePreview';
// import analyzeResume from '../utils/analyzeResume';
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
                jobDescription: jobDetails.description
            },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setAnalysisResult(response.data.analysisResult);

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
                        }}
                        onRemove={() => {
                            setResumeFile(null);
                            setExtractedText('');
                            setAnalysisResult(null);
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

                    {extractedText && (
                        <ResumePreview extractedText={extractedText} />
                    )}

                    {analysisResult && (
                        <div className="mt-8 space-y-6">

                            <AnalysisSummary
                                matchedPercentage={analysisResult.matchedPercentage}
                                matchedCount={analysisResult.matchedKeywords.length}
                                missingCount={analysisResult.missingKeywords.length}
                                strengths={analysisResult.strengths}
                                weaknesses={analysisResult.weaknesses}
                            />

                            <MatchScore matchPercentage={analysisResult.matchedPercentage}
                            />

                            {/* matched & missing keywords */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <Matchedkeywords
                                    keywords={analysisResult.matchedKeywords}
                                />

                                <MissingKeywords
                                    keywords={analysisResult.missingKeywords}
                                />
                            </div>

                            <KeywordSuggestions
                                suggestions={analysisResult.suggestions}
                            />

                            <ResumeTips 
                               tips={analysisResult.resumeTips}
                            />


                            {/* Download Report Button */}
                            <div className="flex justify-end print:hidden">
                                <DownloadReportBtn
                                    onDownload={downloadReport}
                                />
                            </div>

                            {/* ATS Analysis Report */}
                            <ATSReport
                                resumeFile={resumeFile}
                                jobDetails={jobDetails}
                                analysisResult={analysisResult}
                            />
                        </div>
                    )}
                </div>
            </div>

        </div>
    )
}

export default ATSAnalyzer
