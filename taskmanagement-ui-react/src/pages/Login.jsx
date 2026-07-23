import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { Link } from "react-router-dom";
function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();



const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("role");

    navigate("/login");
};
   const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        const response = await loginUser({
            email: username,
            password: password
        });
console.log(response.data); 
        localStorage.setItem("token", response.data.token);
localStorage.setItem("name", response.data.name);
localStorage.setItem("email", response.data.email);
localStorage.setItem("role", response.data.role);

        alert("Login Successful");

        navigate("/dashboard");

    } catch (error) {

        alert("Invalid Email or Password");
        console.error(error);

    }
};
    return (

        <div
            className="d-flex justify-content-center align-items-center bg-light"
            style={{ height: "100vh" }}
        >

            <div
                className="card shadow border-0"
                style={{ width: "400px" }}
            >

                <div className="card-body p-4">

                    <h2 className="text-center mb-4">
                        Task Manager
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label">
                                Username
                            </label>

                            <input
                                className="form-control"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">
                                Password
                            </label>

                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                        </div>

                        <button
                            className="btn btn-primary w-100"
                        >
                            Login
                        </button>
<div className="text-center mt-3">

    Don't have an account?

    <Link
        to="/register"
        className="ms-2 text-decoration-none fw-bold"
    >
        Register
    </Link>

</div>
                    </form>

                </div>

            </div>

        </div>

    );

}

export default Login;