import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formData.email || !formData.password) {
            alert("Please fill all fields.");
            return;
        }

        try {

            setLoading(true);

            const response = await api.post("/login", formData);

            localStorage.setItem(
                "token",
                response.data.access_token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            alert(response.data.message);

            navigate("/dashboard");

        } catch (error) {

            if (error.response) {

                alert(error.response.data.message);

            } else {

                alert("Server Error");

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div
            className="container-fluid vh-100 d-flex justify-content-center align-items-center"
            style={{
                background: "linear-gradient(to right, #4facfe, #00f2fe)"
            }}
        >

            <div
                className="card shadow-lg p-4"
                style={{
                    width: "420px",
                    borderRadius: "15px"
                }}
            >

                <h2
                    className="text-center mb-4"
                    style={{
                        color: "#0d6efd",
                        fontWeight: "bold"
                    }}
                >
                    InterviewAI
                </h2>

                <h3 className="text-center mb-4">
                    Login
                </h3>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label className="form-label">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Enter Password"
                            value={formData.password}
                            onChange={handleChange}
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="text-center mt-3 mb-0">

                    Don't have an account?

                    <Link
                        to="/register"
                        className="ms-2 text-decoration-none"
                    >
                        Register
                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;