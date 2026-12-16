import google.generativeai as genai
import os
import json

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def analyze_resume(resume_text):

    prompt = f"""
You are an expert HR recruiter.

Analyze the following resume.

Return:

1. Skills
2. Strengths
3. Weaknesses
4. Suitable Job Role

Resume:

{resume_text}
"""

    response = model.generate_content(prompt)

    return response.text


def generate_questions(resume_text):

    prompt = f"""
You are an experienced technical interviewer.

Based on the following resume generate exactly 10 interview questions.

Requirements

5 Technical
3 HR
2 Project

Return ONLY JSON.

Example

[
    {{
        "id":1,
        "type":"Technical",
        "question":"What is Flask?"
    }}
]

Resume

{resume_text}
"""

    response = model.generate_content(prompt)

    text = response.text.strip()

    if text.startswith("```json"):
        text = text.replace("```json", "").replace("```", "").strip()

    elif text.startswith("```"):
        text = text.replace("```", "").strip()

    return json.loads(text)


# ----------------------------
# LOCAL ANSWER EVALUATION
# ----------------------------

def evaluate_answer(question, answer):

    answer = answer.strip()

    length = len(answer.split())

    if length >= 80:
        score = 10

    elif length >= 60:
        score = 9

    elif length >= 40:
        score = 8

    elif length >= 25:
        score = 7

    elif length >= 10:
        score = 6

    else:
        score = 4

    return {

        "score": score,

        "strengths": "Answer submitted successfully.",

        "weaknesses": "Try adding more technical details and examples.",

        "correct_answer": "Evaluation is performed locally in demo mode.",

        "suggestions": "Explain concepts with examples for better interview performance."

    }