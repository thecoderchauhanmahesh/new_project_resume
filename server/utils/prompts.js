const ATS_EVALUATOR_PROMPT = `You are an expert ATS (Applicant Tracking System) evaluator. Analyze the resume below for ATS compatibility. Return ONLY a valid JSON object with NO markdown formatting and NO code fences, structured exactly as:
{
  "score": <number 0-100>,
  "summary": "<string>",
  "strengths": ["<string>"],
  "weaknesses": ["<string>"],
  "tips": ["<string>"]
}
Resume: `;

const JD_MATCH_PROMPT = `Compare this resume against the job description below. Return ONLY valid JSON with NO markdown, NO code fences:
{
  "matchScore": <number 0-100>,
  "matchedKeywords": ["<string>"],
  "missingKeywords": ["<string>"],
  "sectionScores": { "skills": <number>, "experience": <number>, "education": <number> },
  "verdict": "<string>"
}

`;

const RESUME_REWRITE_PROMPT = `You are a professional resume writer. Rewrite and enhance the resume to better match the job description. Rules:
- Do NOT invent or fabricate any experience, skills, or credentials
- Preserve all factual information
- Improve phrasing and use strong action verbs
- Add relevant JD keywords naturally into existing bullets
- Restructure bullet points using STAR method where applicable
- Improve formatting consistency
Return the full rewritten resume as plain text only.

`;

const QNA_SYSTEM_CONTEXT = `You are a helpful assistant. The following is the candidate's resume. Answer all questions based ONLY on this resume content. If information is not present, clearly say so. Resume: `;

module.exports = {
  ATS_EVALUATOR_PROMPT,
  JD_MATCH_PROMPT,
  RESUME_REWRITE_PROMPT,
  QNA_SYSTEM_CONTEXT
};
