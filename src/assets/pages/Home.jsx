import React from "react";
import { useState } from "react";
function HomePage() {
  const [formData, setFormData] = useState("");
  const [geminiData, setGeminiData] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  async function handleChange() {
    setIsLoading(true);
    console.log("form data changed", formData);
    const prompt =` You are a professional career coach and resume optimization expert. 
Your task is to generate a personalized cover letter, improve the resume content, 
and provide an ATS (Applicant Tracking System) analysis.
Inputs:
Company Name: ${formData.companyName}
Experience Level: ${formData.applyingAsA}  (Fresher / Experienced)
Job Description: ${formData.jobDescription}
Current Resume: ${formData.currentResume} (If empty, assume no resume exists and create a draft)
Preferred Tone: ${formData.coverLetterTone}
Output (format clearly in sections):
1. Tailored Cover Letter  
Write a professional cover letter addressed to ${formData.companyName}.  
Use the specified tone: ${formData.coverLetterTone}.  
Highlight relevant skills and experiences based on the job description.  
2. Updated Resume Content  
Suggest optimized resume summary, bullet points, and skills tailored to ${formData.jobDescription}.  
Ensure the content is concise, achievement-focused, and ATS-friendly.  
3. Keyword Match Analysis  
Extract the most important keywords from the job description.  
Check if they exist in the provided resume (if given).  
List missing keywords that should be added.  
4. ATS Score Estimate (0–100)  
Provide a rough ATS match score for the current resume against the job description.  
Explain the reasoning briefly (e.g., missing keywords, formatting issues, irrelevant content).  
Ensure the response is structured, clear, and easy to display in a React app `

    const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
    const options = {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'X-goog-api-key': 'AIzaSyDhM1W4LQWL3SEra2oKvsg6M-Hpg7Ne9ak'
      },
      body: `{"contents":[{"parts":[{"text":"${prompt}"}]}]}`
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      console.log("generated Gemini data: ", data.candidates[0].content.parts[0].text);
      setGeminiData(data.candidates[0].content.parts[0].text);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }
  // AIzaSyDhM1W4LQWL3SEra2oKvsg6M-Hpg7Ne9ak 
  return (
    <>
      <div style={{ maxWidth: "800px", margin: "2rem auto", padding: "0 1rem" }}>
        <div style={{ 
          background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)", 
          padding: "2rem", 
          borderRadius: "10px",
          marginBottom: "2rem",
          color: "white",
          textAlign: "center"
        }}>
          <div style={{ position: "relative" }}>
            <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>AI Resume Builder</h1>
            <p style={{ fontSize: "1.2rem", opacity: "0.9" }}>Create a professional cover letter and optimize your resume with AI</p>
            <p style={{ 
              position: "absolute", 
              top: "10", 
              right: "0", 
              fontSize: "18px", 
              opacity: "0.8",
              margin: "10"
            }}>
              Made by Saikumar
            </p>
          </div>
        </div>

        <form style={{ 
          background: "white", 
          padding: "2rem",
          borderRadius: "10px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          marginBottom: "2rem"
        }}>
          <h2 style={{ marginBottom: "1.5rem", color: "#1e3c72" }}>Enter Your Details</h2>
          <div className="mb-4">
            <label htmlFor="exampleInputEmail1" className="form-label" style={{ fontWeight: "500", color: "#2a5298" }}>Company Name</label>
            <input 
              type="text" 
              className="form-control" 
              id="exampleInputEmail1" 
              aria-describedby="emailHelp"
              value={formData.companyName} 
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              style={{ padding: "0.75rem", borderRadius: "6px" }}
            />
            <div id="emailHelp" className="form-text">Company that you are applying to.</div>
          </div>
          <div className="mb-4">
            <label htmlFor="applyingAsA" className="form-label" style={{ fontWeight: "500", color: "#2a5298" }}>Experience Level</label>
            <select 
              className="form-select" 
              aria-label="Default select example" 
              id="applyingAsA"
              value={formData.applyingAsA} 
              onChange={(e) => setFormData({ ...formData, applyingAsA: e.target.value })}
              style={{ padding: "0.75rem", borderRadius: "6px" }}
            >
              <option value="fresher">Fresher</option>
              <option value="Experienced">Experienced</option>
            </select>
            <div className="form-text">Select your experience level</div>
          </div>
          <div className="mb-4">
            <label htmlFor="coverLetterTone" className="form-label" style={{ fontWeight: "500", color: "#2a5298" }}>Cover Letter Tone</label>
            <select 
              className="form-select" 
              aria-label="Default select example" 
              id="coverLetterTone"
              value={formData.coverLetterTone} 
              onChange={(e) => setFormData({ ...formData, coverLetterTone: e.target.value })}
              style={{ padding: "0.75rem", borderRadius: "6px" }}
            >
              <option value="Formal">Formal</option>
              <option value="Informal">Informal</option>
              <option value="Casual">Casual</option>
            </select>
            <div className="form-text">Select the tone for your cover letter</div>
          </div>

          <div className="mb-4">
            <label className="form-label" htmlFor="jobDescription" style={{ fontWeight: "500", color: "#2a5298" }}>Job Description</label>
            <textarea 
              className="form-control"
              name="jobDescription" 
              rows="5" 
              id="jobDescription"
              value={formData.jobDescription} 
              onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
              style={{ 
                padding: "0.75rem", 
                borderRadius: "6px",
                resize: "vertical",
                minHeight: "120px"
              }}
              placeholder="Paste the job description here..."
            ></textarea>
            <div className="form-text">Provide the complete job description for better results</div>
          </div>

          <div className="mb-4">
            <label className="form-label" htmlFor="currentresume" style={{ fontWeight: "500", color: "#2a5298" }}>Current Resume</label>
            <textarea 
              className="form-control"
              name="currentresume" 
              rows="5" 
              id="currentresume"
              value={formData.currentResume} 
              onChange={(e) => setFormData({ ...formData, currentResume: e.target.value })}
              style={{ 
                padding: "0.75rem", 
                borderRadius: "6px",
                resize: "vertical",
                minHeight: "120px"
              }}
              placeholder="Paste your current resume here..."
            ></textarea>
            <div className="form-text">Your existing resume content for optimization</div>
          </div>

          <button 
            type="button" 
            className="btn btn-primary"
            onClick={handleChange}
            style={{
              background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
              border: "none",
              padding: "0.75rem 2rem",
              fontSize: "1.1rem",
              fontWeight: "500",
              width: "100%",
              marginTop: "1rem"
            }}
          >
            Generate Cover Letter
          </button>
        </form>
        {isLoading ? (
          <div style={{ 
            background: "white",
            padding: "2rem",
            borderRadius: "10px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            textAlign: "center"
          }}>
            <div className="spinner-border text-primary" role="status" style={{ width: "3rem", height: "3rem" }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p style={{ 
              marginTop: "1rem", 
              fontSize: "1.2rem", 
              color: "#1e3c72",
              fontWeight: "500"
            }}>
              Generating response, please wait...
            </p>
          </div>
        ) : geminiData && (
          <div style={{ 
            background: "white",
            padding: "2rem",
            borderRadius: "10px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
          }}>
            <h2 style={{ color: "#1e3c72", marginBottom: "1.5rem" }}>Generated Content</h2>
            {geminiData.split(/(?=\d+\.)/).map((section, index) => {
              if (!section.trim()) return null;
              // Clean up the section to remove ** and unwanted formatting
              const cleanedSection = section.replace(/\*\*/g, '').replace(/Output:/g, '').trim();
              const [title, ...content] = cleanedSection.split('\n');
              
              // Skip sections that don't start with a number
              if (!/^\d+\./.test(title)) return null;
              
              return (
                <div key={index} style={{ marginBottom: "1.5rem", padding: "1rem", border: "1px solid #ddd", borderRadius: "8px" }}>
                  <h3 style={{ color: "#2c3e50", marginBottom: "1rem" }}>{title}</h3>
                  <div style={{ whiteSpace: "pre-wrap", background: "#f8f9fa", padding: "1rem", borderRadius: "4px" }}>
                    {content.join('\n').trim()}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default HomePage;