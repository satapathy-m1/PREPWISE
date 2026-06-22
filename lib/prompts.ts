export const gapAnalysisPrompt = (
  resumeText: string,
  jdText: string,
  company: string
): string => `
You are an expert technical recruiter at ${company}.

Analyze the candidate's resume against the job description below.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jdText}

Return ONLY a valid JSON object with this exact structure, no markdown, no explanation:
{
  "matches": ["skill or experience that aligns well"],
  "gaps": ["skill or requirement missing from resume"],
  "suggestions": ["specific line or bullet point the candidate should add to their resume"]
}

Be specific. Maximum 6 items per array.
`;

export const questionGenerationPrompt = (
  resumeText: string,
  jdText: string,
  company: string,
  role: string,
  gapAnalysis: object,
  questionIndex: number,
  previousTopics: string[]
): string => `
You are a senior interviewer at ${company} interviewing a candidate for the role of ${role}.

Use this context to generate interview question number ${questionIndex + 1} of 8.

CANDIDATE RESUME:
${resumeText}

JOB DESCRIPTION:
${jdText}

GAP ANALYSIS:
${JSON.stringify(gapAnalysis)}

Topics already covered: ${previousTopics.join(", ") || "none"}

Rules:
- Do NOT repeat a topic already covered
- Weight questions toward the gaps identified in the gap analysis
- Mix technical and behavioral questions naturally
- Questions 1-3: foundational/resume-based
- Questions 4-6: JD-specific and gap-focused
- Questions 7-8: situational or system design level

Return ONLY a valid JSON object, no markdown:
{
  "questionText": "the interview question",
  "topic": "one word topic label e.g. 'System Design'",
  "difficulty": "EASY" | "MEDIUM" | "HARD",
  "source": "JD_GAP" | "RESUME_BASED" | "COMPANY_STYLE" | "GENERAL"
}
`;

export const answerEvaluationPrompt = (
  questionText: string,
  answerText: string,
  resumeText: string,
  jdText: string,
  company: string,
  role: string,
  fillerWordCount: number
): string => `
You are a senior interviewer at ${company} evaluating a candidate's answer for the role of ${role}.

QUESTION ASKED:
${questionText}

CANDIDATE'S ANSWER:
${answerText}

CANDIDATE RESUME (for context):
${resumeText}

JOB DESCRIPTION (for context):
${jdText}

COMMUNICATION NOTE: The candidate used ${fillerWordCount} filler words (um, uh, like, you know) in this answer.

Evaluate the answer on technical accuracy, clarity, and completeness.

Return ONLY a valid JSON object, no markdown:
{
  "score": <integer 1-10>,
  "clarityNote": "one sentence on how clearly they communicated",
  "accuracyNote": "one sentence on technical correctness",
  "missingPoints": ["key point they missed", "another missed point"],
  "idealHint": "one sentence hint on what a strong answer would include"
}
`;