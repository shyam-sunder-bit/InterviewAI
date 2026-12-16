import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function Resume() {

    const navigate = useNavigate();

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const uploadResume = async (e) => {

        e.preventDefault();

        if (!file) {

            alert("Please select a resume.");

            return;

        }

        try {

            setLoading(true);

            const formData = new FormData();

            formData.append("resume", file);

            // Upload Resume

            const uploadResponse = await api.post(

                "/upload",

                formData,

                {

                    headers: {

                        "Content-Type": "multipart/form-data"

                    }

                }

            );

            const resumeData = uploadResponse.data;

            localStorage.setItem(

                "resumeData",

                JSON.stringify(resumeData)

            );

            const user = JSON.parse(

                localStorage.getItem("user")

            );

            // Save Interview

            const interviewResponse = await api.post(

                "/save-interview",

                {

                    user_id: user.id,

                    resume_filename: resumeData.filename,

                    score: 0,

                    total_questions: resumeData.questions.length

                }

            );

            localStorage.setItem(

                "interviewId",

                interviewResponse.data.interview_id

            );

            alert("Resume Uploaded Successfully");

            navigate("/dashboard");

        }

        catch (error) {

            console.log(error);

            if (error.response) {

                alert(error.response.data.message);

            }

            else {

                alert("Server Error");

            }

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div
            className="container-fluid vh-100 d-flex justify-content-center align-items-center"
            style={{
                background: "linear-gradient(to right,#4facfe,#00f2fe)"
            }}
        >

            <div
                className="card shadow p-4"
                style={{
                    width: "500px",
                    borderRadius: "15px"
                }}
            >

                <h2 className="text-center text-primary mb-4">

                    Upload Resume

                </h2>

                <form onSubmit={uploadResume}>

                    <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="form-control"
                        onChange={(e) => setFile(e.target.files[0])}
                    />

                    <button
                        className="btn btn-primary w-100 mt-4"
                        disabled={loading}
                    >

                        {

                            loading

                                ?

                                "Uploading..."

                                :

                                "Upload Resume"

                        }

                    </button>

                </form>

                <button
                    className="btn btn-secondary w-100 mt-3"
                    onClick={() => navigate("/dashboard")}
                >

                    Back

                </button>

            </div>

        </div>

    );

}

export default Resume;