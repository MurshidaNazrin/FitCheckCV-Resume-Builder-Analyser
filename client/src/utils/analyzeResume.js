import React from 'react'

const stopWords = [
    'the', 'and', 'for', 'with', 'you', 'your',
    'are', 'our', 'this', 'that', 'from', 'have',
    'has', 'will', 'can', 'who', 'what', 'when',
    'where', 'how', 'all', 'any', 'into', 'their',
    'they', 'them', 'was', 'were', 'been', 'being',
    'about', 'using', 'use', 'work', 'working',
    'experience', 'years', 'ability', 'strong',
    'good', 'excellent', 'knowledge', 'skills',
    'required', 'preferred','looking','requirements',
    'understanding'
];

const analyzeResume = (resumeText, jobDescription) => {
    if (!resumeText || !jobDescription) {
        return {
            matchedKeywords: [],
            missingKeywords: [],
            matchedPercentage: 0
        };
    }

    const normalizedResume = resumeText.toLowerCase();
    const normalizedJobDescription = jobDescription.toLowerCase();

    const keywords = normalizedJobDescription
        .replace(/[^\w\s.+#-]/g, '')
        .split(/\s+/)
        .filter(word =>
            word.length > 2 &&
            !stopWords.includes(word)
        );

    // remove duplicate keywords
    const uniqueKeywords = [...new Set(keywords)];

    const matchedKeywords = uniqueKeywords.filter(keyword =>
        normalizedResume.includes(keyword)
    );

    const missingKeywords = uniqueKeywords.filter(keyword =>
        !normalizedResume.includes(keyword)
    );

    // calculate percentage
    const matchedPercentage = uniqueKeywords.length > 0
        ? Math.round((matchedKeywords.length / uniqueKeywords.length) * 100)
        : 0;
    return {
        matchedKeywords, missingKeywords, matchedPercentage
    };
};

export default analyzeResume
