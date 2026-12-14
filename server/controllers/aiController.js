import Resume from "../models/Resume.js";
import ai from "../configs/ai.js";


// controller for enhancing a resume's proffessional summary
// POST: /api/ai/enhance-pro-sum
export const enhanceProfessionalSummary = async (req, res) => {
    try {
        const { userContent } = req.body;
        if (!userContent) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                { role: 'system', content: "You are an expert in resume writing. Your task is to enhance the proffessional summary of a resume.The summary should be 1-2 sentences also highlighting key skills, experience, and creer objectives. Make it compelling and ATS-friendly. and only return text no options or anything else." },
                {
                    role: 'user',
                    content: userContent,
                }
            ],
        })

        const enhancedContent = response.choices[0].message.content;
        return res.status(200).json({ enhancedContent });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}



// controller for enhancing a resume's jobDescription
// POST: /api/ai/enhance-job-dec
export const enhanceJobDescription = async (req, res) => {
    try {
        const { userContent } = req.body;
        if (!userContent) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                { role: 'system', content: "You are an expert in resume writing. Your task is to enhance the job description of a resume.The job description should be 1-2 sentences also highlighting key responsibilities and achievements. Use action verbs and quantifiable results where possible. Make it ATS-friendly. and only return text no options or anything else." },
                {
                    role: 'user',
                    content: userContent,
                }
            ],
        })

        const enhancedContent = response.choices[0].message.content;
        return res.status(200).json({ enhancedContent });
        // console.log(enhancedContent);
        

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}


// controller for uploading a resume to the database
// POST: /api/ai/upload-resume
export const uploadResume = async (req, res) => {
    try {
        const { resumeText, title } = req.body;
        const userId = req.userId;

        if (!resumeText) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const systemPrompt = "You are an expert AI agent to extract data from resume."

        const userPrompt = `extract data from this resume: ${resumeText} 
       
       Provide data in the following JSON format with no additional text before or 
       after:

    proffessional_summary: { type: String, default: "" },
    skills: [{ type: String }],
    personal_info: {
        image: { type: String, default: '' },
        full_name: { type: String, default: '' },
        proffession: { type: String, default: '' },
        email: { type: String, default: '' },
        phone: { type: String, default: '' },
        location: { type: String, default: '' },
        linkedIn: { type: String, default: '' },
        website: { type: String, default: '' },
    },
    experience: [
        {
            comapny: { type: String },
            position: { type: String },
            start_date: { type: String },
            end_date: { type: String },
            description: { type: String },
            is_current: { type: Boolean },
        }
    ],
    project: [
        {
            name: { type: String },
            title: { type: String },
            description: { type: String }
        }
    ],
    education: [
        {
            institution: { type: String },
            degree: { type: String },
            field: { type: String },
            graduation_date: { type: String },
            cgpa: { type: String },
        }
       
       `;

        const response = await ai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                { role: 'system', content: systemPrompt },
                {
                    role: 'user',
                    content: userPrompt,
                }
            ],
            response_format: { type: 'json_object' }
        })

        const extractedData = response.choices[0].message.content;
        const parsedData = JSON.parse(extractedData);
        const newResume = await Resume.create({ userId, title, ...parsedData })

        res.json({ resumeId: newResume._id });

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}



// export const uploadResume = async (req, res) => {
//     try {
//         const { resumeText, title } = req.body;
//         const userId = req.userId;

//         if (!resumeText) {
//             return res.status(400).json({ message: 'Missing required fields' });
//         }

//         const systemPrompt = "You are an expert AI agent that extracts structured data from resumes and returns valid JSON only.";

//         const userPrompt = `Extract data from this resume: ${resumeText}

// Return ONLY a valid JSON object matching this exact structure (use empty strings "" or empty arrays [] if a field is not found):
// {
//     "proffessional_summary": "",
//     "skills": [],
//     "personal_info": {
//         "image": "",
//         "full_name": "",
//         "proffession": "",
//         "email": "",
//         "phone": "",
//         "location": "",
//         "linkedIn": "",
//         "website": ""
//     },
//     "experience": [
//         {
//             "comapny": "",
//             "position": "",
//             "start_date": "",
//             "end_date": "",
//             "description": "",
//             "is_current": false
//         }
//     ],
//     "project": [
//         {
//             "name": "",
//             "title": "",
//             "description": ""
//         }
//     ],
//     "education": [
//         {
//             "institution": "",
//             "degree": "",
//             "field": "",
//             "graduation_date": "",
//             "cgpa": ""
//         }
//     ]
// }`;

//         const response = await ai.chat.completions.create({
//             model: process.env.OPENAI_MODEL || 'gemini-3.5-flash-lite',
//             messages: [
//                 { role: 'system', content: systemPrompt },
//                 { role: 'user', content: userPrompt }
//             ],
//             response_format: { type: 'json_object' }
//         });

//         let extractedData = response.choices[0].message.content;
        
//         // Safely remove markdown code fences if the AI includes them
//         extractedData = extractedData.replace(/```json|```/g, '').trim();
        
//         const parsedData = JSON.parse(extractedData);
//         const newResume = await Resume.create({ userId, title, ...parsedData });

//         res.json({ resumeId: newResume._id });

//     } catch (error) {
//         console.error("Upload Resume Error:", error);
//         return res.status(400).json({ message: error.message });
//     }
// };
