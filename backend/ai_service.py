import google.generativeai as genai
import os

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def analyze_resume(resume_text):

    prompt = f"""
You are an expert HR recruiter.

Analyze this resume and return:

1. Skills
2. Strengths
3. Weaknesses
4. Suitable Job Role

Resume:

{resume_text}
"""

    response = model.generate_content(prompt)

    return response.text