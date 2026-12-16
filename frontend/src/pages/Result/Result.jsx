import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Result() {

    const navigate = useNavigate();

    const [result, setResult] = useState(null);

    useEffect(() => {

        const resultData = JSON.parse(
            localStorage.getItem("resultData")
        );

        if (!resultData) {

            navigate("/dashboard");

            return;

        }

        setResult(resultData);

    }, [navigate]);

    if (!result) {

        return (

            <div className="container mt-5">

                <h2>

                    Loading...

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

            <div className="card shadow p-5">

                <h2 className="text-center text-success">

                    🎉 Interview Completed

                </h2>

                <hr />

                <div className="mt-4">

                    <h4>

                        Final Score :

                        <span className="text-primary ms-2">

                            {result.final_score}/10

                        </span>

                    </h4>

                    <h4 className="mt-3">

                        Questions Attempted :

                        <span className="text-primary ms-2">

                            {result.questions_attempted}

                        </span>

                    </h4>

                    <h4 className="mt-3">

                        Status :

                        <span className="text-success ms-2">

                            {result.status}

                        </span>

                    </h4>

                </div>

                <button
                    className="btn btn-primary mt-5"
                    onClick={() => navigate("/dashboard")}
                >

                    Back To Dashboard

                </button>

            </div>

        </div>

    );

}

export default Result;