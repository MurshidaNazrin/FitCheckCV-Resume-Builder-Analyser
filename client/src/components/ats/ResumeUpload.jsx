import React, { useRef, useState } from 'react';
import { FileCheck2, FileText, UploadCloud, File, X } from 'lucide-react';
import toast from 'react-hot-toast';


const ResumeUpload = ({ file, onFileSelect, onRemove}) => {

    const inputRef = useRef(null);

    const [isDragging, setIsDragging] = useState(false);

    // File validation
    const validateFile = (selectedFile) => {
        
        if (!selectedFile) return;

        const allowedTypes = [
            'application/pdf',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ];

        const fileExtension = selectedFile.name.split('.').pop().toLowerCase();

        if (!['pdf', 'docx'].includes(fileExtension)) {
            toast.error('Only PDF and DOCX files are allowed.');
            return;
        }

        if (!allowedTypes.includes(selectedFile.type)) {
            toast.error('Invalid file format. Please upload a PDF or DOCX file.');
            return;
        }

        // maximum file size 10MB
        if (selectedFile.size > 10 * 1024 * 1024) {
            toast.error('File size should not exceed 10MB.');
            return;
        }

        onFileSelect(selectedFile);
    };


    // file input change
    const handleFileChange = (event) => {
        const selectedFile = event.target.files?.[0];
        validateFile(selectedFile);
        event.target.value = '';
    };


    const handleDragOver = (event) => {
        event.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (event) => {
        event.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);

        const droppedFile = event.dataTransfer.files?.[0];
        validateFile(droppedFile);
    }

    const handleRemove = () => {
        onRemove();
         setExtractedText('');
        toast.success('Resume removed successfully!');
    };


    const formatFileSize = (size) => {
        if (size < 1024 * 1024) {
            return `${(size / 1024).toFixed(1)} KB`;
        }

        return `${(size / (1024 * 1024)).toFixed(2)} MB`;
    };


    return (
        <div className='bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm mt-3'>

            <div className="flex items-center gap-3 mb-6">

                <div className="p-2.5 bg-blue-50 text-[#31adcd] rounded-xl">
                    <FileText className='size-5' />
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                        Upload Your Resume
                    </h2>

                    <p className="text-sm text-slate-500 mt-0.5">
                        Upload your existing resume to check its ATS compatibility.
                    </p>
                </div>

            </div>

            {/* hidden file input */}
            <input ref={inputRef} type="file" accept='.pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                hidden onChange={handleFileChange}
            />

            {/* uploaded file */}
            {file ? (

                <div className="border border-emerald-200 bg-emerald-50/50 rounded-xl p-5">
                    <div className='flex items-center justify-between gap-4'>
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="p-3 bg-white rounded-xl text-emerald-600 border border-emerald-100">
                                <FileCheck2 className='size-7' />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-slate-800 truncate">{file.name}</p>
                                <p className="text-xs text-slate-500 mt-1">{formatFileSize(file.size)} - Uploaded successfully</p>
                            </div>
                        </div>

                        <button type='button' onClick={handleRemove} className='p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer' title='Remove file'>
                            <X className="size-5" />
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium mt-4 cursor-pointer"
                    >
                        Replace Resume
                    </button>
                </div>
            ) : (
                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => inputRef.current?.click()}

                    className={`flex flex-col items-center justify-center text-center border-2 border-dashed rounded-xl px-5 py-12 cursor-pointer transition-all duration-200

            ${isDragging
                            ? 'border-[#31adcd] bg-blue-50'
                            : 'border-slate-300 hover:border-[#2896b3] hover:bg-blue-50/40'
                        }`}
                >

                    <div className="p-4 bg-blue-50 text-[#31adcd] rounded-full mb-4">

                        <UploadCloud className="size-8" />

                    </div>

                    <h3 className="text-base font-semibold text-slate-800">
                        Drag & Drop your resume here
                    </h3>

                    <p className='text-sm text-slate-500 mt-2'>or click to browse files</p>

                    <span className='mt-4 px-4 py-2 bg-[#31adcd] text-white text-sm font-medium rounded-lg hover:bg-[#2896b3] transition-colors'>
                        Browse Files
                    </span>
                    <p className="text-xs text-slate-400 mt-4">

                        Supported formats: PDF, DOCX · Maximum size: 10 MB

                    </p>
                </div>
            )}


            {/* Upload Information */}

            <div className="flex items-start gap-2 mt-5 text-xs text-slate-500">

                <File className="size-4 shrink-0 mt-0.5" />

                <p>
                    Make sure your resume contains readable text.
                    Scanned image-only PDFs may not be parsed correctly.
                </p>

            </div>

        </div>

       
    );
};

export default ResumeUpload
