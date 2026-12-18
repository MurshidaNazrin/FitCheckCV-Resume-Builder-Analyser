import pdfToText from 'react-pdftotext';
import mammoth from 'mammoth';

const extractResumeText = async (file) =>{

    if(!file){
        throw new Error('Please upload a resume.')
    }

    const fileExtension = file.name.split('.').pop().toLowerCase();

    let extractedText = '';

    // pdf extraction
    if(fileExtension === 'pdf'){
        extractedText = await pdfToText(file);
    }

    // DOCX extraction
    else if(fileExtension === 'docx'){
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });

        extractedText = result.value;
    } else{
        throw new Error('Unsupported file format.');
    }

    if(!extractedText || !extractedText.trim()) {
        throw new Error('Could not extract text from this resume.')
    }

    return extractedText.trim();
};

export default extractResumeText;