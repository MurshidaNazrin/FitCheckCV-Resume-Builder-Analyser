import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, FileText, History, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../configs/api';
import ATSReport from '../components/ats/ATSReport';

const ATSHistory = () => {
    const { token } = useSelector(state => state.auth);

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedAnalysis, setSelectedAnalysis] = useState(null);
    const [reportLoading, setReportLoading] = useState(false);
    const [deletingId, setDeletingId] = useState(null);


    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await api.get('/api/ai/ats-history', {
                    headers: {
                        Authorization: token
                    }
                });

                if (response.data.success) {
                    setHistory(response.data.history)
                }
            } catch (error) {
                console.error('Failed to fetch ATS history:', error);
                toast.error(
                    error?.response?.data?.message ||
                    'Failed to load ATS analysis history. Please try again.'
                );
            } finally {
                setLoading(false)
            }
        };

        if (token) {
            fetchHistory();
        } else {
            setLoading(false);
        }
    }, [token]);



    const handleViewReport = async (historyId) => {
        try {
            setReportLoading(true);

            const response = await api.get(`/api/ai/ats-history/${historyId}`, {
                headers: {
                    Authorization: token
                }
            });

            if (response.data.success) {
                setSelectedAnalysis(response.data.analysis)
            }
        } catch (error) {
            console.error('Failed to fetch ATS report:', error);
        } finally {
            setReportLoading(false);
        }
    };



    if (reportLoading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">

                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

                <p className="text-gray-500 mt-4 text-sm">
                    Loading ATS report...
                </p>

            </div>
        );
    }



    if (selectedAnalysis) {
        return (
            <div className="min-h-screen bg-gray-50 p-6">

                <button onClick={() => setSelectedAnalysis(null)}
                    className='mb-6 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700
                        hover:bg-gray-100 transition'>
                    <ArrowLeft />
                </button>


                {/* previous ATS resport */}
                <ATSReport
                    resumeFile={{
                        name: selectedAnalysis.resumeName
                    }}
                    jobDetails={{
                        jobTitle: selectedAnalysis.jobTitle,
                        companyName: selectedAnalysis.companyName
                    }}
                    analysisResult={selectedAnalysis.analysisResult}
                    analysisDate={selectedAnalysis.createdAt}
                />

            </div>
        );
    }


    const deleteAnalysis = async (historyId) => {

        const isConfirmed = window.confirm('Are you sure you want to delete this ATS analysis?');
        if (!isConfirmed) return;
        try {
            setDeletingId(historyId);

            const response = await api.delete(`/api/ai/ats-history/${historyId}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            if (response.data.success) {
                setHistory(prevHistory => prevHistory.filter(item => item._id !== historyId)
                );
                toast.success(response.data.message);
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                'Failed to delete ATS analysis'
            );
        } finally {
            setDeletingId(null);
        };
    }


    return (
        <div className='min-h-screen bg-gray-50 p-6'>

            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-3 bg-blue-100 rounded-xl">
                        <History className='text-blue-600' size={26} />
                    </div>


                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            ATS Analysis History
                        </h1>

                        <p className="text-gray-500 text-sm">
                            View and manage your previous resume analysis.
                        </p>
                    </div>
                </div>
            </div>


            {/* content */}
            <div className="bg-white rounded-xl border border-gray-200 p-8">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-12">
                        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

                        <p className="text-gray-500 mt-4 text-sm">
                            Loading your analysis history...
                        </p>
                    </div>

                ) : history.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-12">

                        <div className="p-4 bg-gray-100 rounded-full mb-4">
                            <FileText size={36} className="text-gray-400" />
                        </div>

                        <h2 className="text-lg font-semibold text-gray-700">
                            No Analysis History Yet
                        </h2>

                        <p className="text-gray-500 text-sm mt-2 max-w-md">
                            Your previous ATS analysis reports will appear here.
                            Upload a resume and analyze it to get started.
                        </p>

                    </div>
                ) : (
                    <div className='w-full'>
                        <p className="text-gray-600 text-sm mb-6">
                            You have {history.length} saved analysis reports.
                        </p>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            {history.map((item) => (
                                <div
                                    key={item._id}
                                    onClick={() => handleViewReport(item._id)}
                                    role='button' tabIndex={0} onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            handleViewReport(item._id);
                                        }
                                    }}
                                    className='border border-gray-200 rounded-xl p-5 hover:shadow-md transition'>

                                    {/* resume details */}
                                    <div className='flex items-start justify-between gap-3 mb-4'>

                                        <div className="p-3 bg-blue-100 rounded-lg">
                                            <FileText className='text-blue-600' size={24} />
                                        </div>

                                        <div className="flex-1 min-w-0">

                                            <h3 className="font-semibold text-gray-800 truncate">
                                                {item.resumeName}
                                            </h3>

                                            <p className="text-sm text-gray-500 mt-1">
                                                {item.jobTitle || 'Job title not specified'}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                {item.companyName || 'Company not specified'}
                                            </p>

                                        </div>

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                deleteAnalysis(item._id);
                                            }}
                                            disabled={deletingId === item._id}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition disabled:opacity-50"
                                            title="Delete analysis"
                                        >
                                            <Trash2 size={19} />
                                        </button>
                                    </div>

                                    {/* match score */}
                                    <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4">

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                ATS Match Score
                                            </p>

                                            <p className="text-2xl font-bold text-blue-600">
                                                {item.analysisResult?.matchedPercentage ?? 0}%
                                            </p>
                                        </div>

                                        <div className="text-right">

                                            <p className="text-xs text-gray-500">
                                                Analysis Date
                                            </p>

                                            <p className="text-sm font-medium text-gray-700">
                                                {new Date(item.createdAt).toLocaleDateString('en-IN', {
                                                    day: '2-digit',
                                                    month: 'short',
                                                    year: 'numeric'
                                                })}
                                            </p>
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
}

export default ATSHistory
