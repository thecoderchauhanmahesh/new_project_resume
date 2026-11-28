# ResumeIQ

An AI-powered resume analysis platform using React, Express, and Google Gemini API.

## Features
1. **Resume Upload**: Extract text from PDF or DOCX files.
2. **ATS Score Analysis**: Get an ATS compatibility score with strengths and tips.
3. **JD Match Score**: Compare your resume against a target job description.
4. **Q&A Chat**: Ask an AI assistant questions directly about your resume content.
5. **Resume Rewrite**: Automatically tailor your resume to a job description using the STAR method.

## Setup

1. Copy `.env.example` to `.env` in the root directory and add your `GEMINI_API_KEY`.
2. Install dependencies:
   \`\`\`bash
   npm run install-all
   \`\`\`
3. Start the application:
   \`\`\`bash
   npm run dev
   \`\`\`
This will concurrently start the Vite frontend on `http://localhost:5173` and the Express backend on `http://localhost:5050`.

## Environment Variables

- \`GEMINI_API_KEY\`: Your Google Gemini API Key
- `PORT`: Backend server port (default: 5050)
- \`MAX_FILE_SIZE_MB\`: Max upload file size in MB (default: 5)
