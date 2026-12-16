import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const resumeData = JSON.parse(
        localStorage.getItem("resumeData")
    );

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <div className="container mt-5">

            <div className="d-flex justify-content-between align-items-center">

                <div>

                    <h2>

                        Welcome,

                        <span className="text-primary ms-2">

                            {user?.name}

                        </span>

                    </h2>

                    <p className="text-muted">

                        {user?.email}

                    </p>

                </div>

                <button
                    className="btn btn-danger"
                    onClick={logout}
                >

                    Logout

                </button>

            </div>

            <div className="row mt-5">

                <div className="col-md-4 mb-4">

                    <div className="card shadow p-4 text-center h-100">

                        <h2>

                            📄 Resume

                        </h2>

                        <p>

                            Upload your resume for AI analysis.

                        </p>

                        <button
                            className="btn btn-primary"
                            onClick={() => navigate("/resume")}
                        >

                            {

                                resumeData

                                    ?

                                    "Upload Again"

                                    :

                                    "Upload Resume"

                            }

                        </button>

                    </div>

                </div>

                <div className="col-md-4 mb-4">

                    <div className="card shadow p-4 text-center h-100">

                        <h2>

                            🎤 Interview

                        </h2>

                        <p>

                            Start your AI mock interview.

                        </p>

                        <button
                            className="btn btn-success"
                            onClick={() => {

                                if (!resumeData) {

                                    alert(
                                        "Please upload your resume first."
                                    );

                                    navigate("/resume");

                                    return;

                                }

                                navigate("/interview");

                            }}
                        >

                            Start Interview

                        </button>

                    </div>

                </div>

                <div className="col-md-4 mb-4">

                    <div className="card shadow p-4 text-center h-100">

                        <h2>

                            📊 History

                        </h2>

                        <p>

                            View all previous interviews.

                        </p>

                        <button
                            className="btn btn-dark"
                            onClick={() => navigate("/history")}
                        >

                            View History

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;