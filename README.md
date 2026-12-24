# FitCheckCV - AI-powered Resume Builder & ATS Analyzer
Tailor.Check.Get Hired.

FitCheckCV is an AI-powered resume builder and analyzer designed to help job seekers create proffessional resumes and improve their chances of passing Applicant Tracking Systems(ATS).

The platform allows to build resumes from scratch, customize resume templates, enhance content using AI, and analyze their resumes against specific job descriptions to identify keyword matches, missing skills, and areas for improvement.


## Key Features

-User Authentication – Secure user sign-up and sign-in functionality.

-Create New Resume – Build professional resumes from scratch with an easy-to-use interface.

-Live Resume Preview – Preview resume changes instantly while editing.

-Shareable Resume Links – Generate and share public online resume links.

-AI-Powered Resume Optimization – Upload an existing resume and use AI to improve and optimize its content.

-Resume Management – Easily create, edit, update, and delete multiple resumes from one dashboard.

-Profile Image Management – Upload profile images and remove image backgrounds for a clean, professional look.

-Multiple Resume Templates – Choose from different professionally designed resume templates.

-AI-Powered ATS Resume Analyzer - Analyze resumes against job descriptions using AI and evaluate their compatibility with job requirements.

-ATS Match Score - Get a percentage based match score along with matched and missing keywords.

-Detailed ATS Analysis - Identify resume strengths, weaknesses, formatting issues, and areas for improvement.

-AI-powered Improvement Suggestions - Recieve actionable suggestions and resume tips to improve ATS compatibility.

-ATS Analysis History - Save, view, and delete previous ATS analysis reports.

-Download ATS Reports - Download detailed ATS analysis reports as PDF files.


## Technologies Used

**Frontend:**
- React.js
- Tailwind CSS
- JavaScript(ES6+)
- Redux Toolkit
- React Router DOM
- Axios
- Lucide React
- React Hot Toast
- react-pdftotext

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB

 **AI & File Processing:** 
- Google Gemini API - AI-powered resume enhancement and ATS analysis.


**Image Management:**
- ImageKit - Cloud-based image storage, upload, optimization, and delivery.

**Authentication:**
- JWT
- bcrypt

**Tools:**
- Git & GitHub
- VS Code
- hosting




##  Screenshots

### Landing page
![Home Page](screenshots/landingpage.jpeg)

### Dashboard
![Dashboard Page](screenshots/dashboard.jpeg)

### Builder Page
![Resume Builder Page](screenshots/builder.jpeg)

### ATS analyzer
![ATS analyzer page](screenshots/ATS-analyzer.jpeg)

### ATS analysis Result
![ATS analysis Result](screenshots/ats%20analysis%20result.jpeg)



## Installation & Setup

### 1- CLone the Repository

```bash
git clone https://github.com/MurshidaNazrin/FitCheckCV-Resume-Builder-Analyser
```


```bash
cd Resume Builder and Analyser
```


### 2-Install Frontend Dependencies

```bash
cd client
npm install
```

### 3-Install Backend Dependencies

```bash
cd server
npm install
```

### 4-Configure Environment Variables

Create a .env file inside the server directory.
Add the following variables:

```bash
- PORT = your_port
- JWT_SECRET_KEY = your_JWT_secret_key
- MONGODB_URI = your_mongodb_connection_string
- IMAGEKIT_PRIVATE_KEY = your_imagekit_privateKey
- OPENAI_API_KEY = your_gemini_api_key
- OPENAI_BASE_URI = your_gemini_api_base_url
- OPENAI_MODEL = your_gemini_model_name
```


create a .env file inside the client directory:

```bash
-VITE_BASE_URL = http://localhost:3000/
```

Important:

> Replace placeholder values with your actual credentials.

> Never upload .env files or API keys to GitHub.

> Keep sensitive API credentials on the backend.

> Ensure .env is included in .gitignore.


### 5- Run the Backend
-From the server directory:

```bash
npm run server
```

-From the client directory:

```bash 
   npm run dev
 ```
Open the local URL provided by Vite in your browser.


## How It Works

### Resume Builder Workflow

1-Register or log in.
2-navigate to the dashboard.
3-Create a new Resume.
4-Enter Personal Information, education, experience, and projects.
5-Select a resume template.
6-Preview and customize the resume.
7-Save and download the resume.
8-Share the online resume link when needed.


### ATS Analyzer Workflow

1-Log in to your account.
2-Open the ATS Resume Analyzer.
3-Upload an existing resume.
4-Enter the target job title and company name.
5-Paste the job description.
6-Click Analyze Resume.
7-The application extracts the resume text.
8-The backend sends the resume content and job description for AI analysis.
9-The results display the match percentage, keywords, strengths, weaknesses, and suggestions.
10-The analysis is saved to the user's ATS Analysis History.
11-View previous reports or download the analysis report as PDF.


## Project Objectives

- The main objectives of FitCheck CV are:

- Simplify professional resume creation.

- Help job seekers improve resume content.

- Make resume customization easier.

- Provide AI-assisted resume feedback.

- Help users understand how their resumes align with job descriptions.

- Maintain a history of previous ATS analyses.



## Developer

Murshida Nasrin
MERN Stack Developer

-GitHub:https://github.com/MurshidaNazrin
