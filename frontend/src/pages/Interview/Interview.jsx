import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function Interview() {

    const navigate = useNavigate();

    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answer, setAnswer] = useState("");
    const [answers, setAnswers] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        const resumeData = JSON.parse(
            localStorage.getItem("resumeData")
        );

        if (!resumeData) {

            alert("Please upload your resume first.");

            navigate("/resume");

            return;

        }

        setQuestions(resumeData.questions);

    }, [navigate]);

    const nextQuestion = async () => {

        if (answer.trim() === "") {

            alert("Please write your answer.");

            return;

        }

        try {

            setLoading(true);

            const interviewId = localStorage.getItem("interviewId");

            const updatedAnswers = [

                ...answers,

                answer

            ];

            await api.post(

                "/evaluate-answer",

                {

                    interview_id: interviewId,

                    question: questions[currentQuestion].question,

                    answer: answer

                }

            );

            setAnswers(updatedAnswers);

            setAnswer("");

            if (currentQuestion < questions.length - 1) {

                setCurrentQuestion(currentQuestion + 1);

            }

            else {

                localStorage.setItem(

                    "interviewAnswers",

                    JSON.stringify(updatedAnswers)

                );

                const response = await api.post(

                    `/complete-interview/${interviewId}`

                );

                localStorage.setItem(

                    "resultData",

                    JSON.stringify(response.data)

                );

                navigate("/result");

            }

        }

        catch (error) {

            console.log(error);

            alert("Error while evaluating answer.");

        }

        finally {

            setLoading(false);

        }

    };

    if (questions.length === 0) {

        return (

            <div className="container vh-100 d-flex justify-content-center align-items-center">

                <h2>

                    Loading Questions...

                </h2>

            </div>

        );

    }

    return (

        <div
            className="container mt-5"
            style={{
                maxWidth: "900px"
            }}
        >

            <div className="card shadow p-4">

                <h2 className="text-center text-primary mb-4">

                    AI Mock Interview

                </h2>

                <h5>

                    Question {currentQuestion + 1} of {questions.length}

                </h5>

                <div className="alert alert-primary mt-3">

                    {questions[currentQuestion].question}

                </div>

                <textarea

                    rows="8"

                    className="form-control mt-3"

                    placeholder="Write your answer here..."

                    value={answer}

                    onChange={(e) => setAnswer(e.target.value)}

                />

                <button

                    className="btn btn-success mt-4"

                    onClick={nextQuestion}

                    disabled={loading}

                >

                    {

                        loading

                            ?

                            "Evaluating..."

                            :

                            currentQuestion === questions.length - 1

                                ?

                                "Finish Interview"

                                :

                                "Next Question"

                    }

                </button>

            </div>

        </div>

    );

}

export default Interview;