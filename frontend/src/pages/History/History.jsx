import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function History() {

    const navigate = useNavigate();

    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadHistory();

    }, []);

    const loadHistory = async () => {

        try {

            const user = JSON.parse(
                localStorage.getItem("user")
            );

            const response = await api.get(
                `/history/${user.id}`
            );

            setHistory(response.data.history);

        }

        catch (error) {

            console.log(error);

            alert("Unable to fetch history.");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="container mt-5">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>

                    Interview History

                </h2>

                <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/dashboard")}
                >

                    Back

                </button>

            </div>

            {

                loading

                    ?

                    <h4>Loading...</h4>

                    :

                    history.length === 0

                        ?

                        <div className="alert alert-warning">

                            No Interview History Found

                        </div>

                        :

                        history.map((item) => (

                            <div
                                key={item.id}
                                className="card shadow mb-3 p-3"
                            >

                                <h5>

                                    Interview #{item.id}

                                </h5>

                                <p>

                                    Resume :
                                    <strong>

                                        {" "}
                                        {item.resume_filename}

                                    </strong>

                                </p>

                                <p>

                                    Score :
                                    <strong className="text-success">

                                        {" "}
                                        {item.score}/10

                                    </strong>

                                </p>

                                <p>

                                    Questions :

                                    {" "}

                                    {item.total_questions}

                                </p>

                                <p>

                                    Status :

                                    {" "}

                                    <span className="badge bg-success">

                                        {item.status}

                                    </span>

                                </p>

                                <p>

                                    Date :

                                    {" "}

                                    {item.created_at}

                                </p>

                            </div>

                        ))

            }

        </div>

    );

}

export default History;