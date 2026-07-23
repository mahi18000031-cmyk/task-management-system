import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {

    const navigate = useNavigate();

   const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
});

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {
if (user.password !== user.confirmPassword) {

    alert("Password and Confirm Password do not match.");

    return;
}
        e.preventDefault();

        try {

            await registerUser(user);

            alert("Registration Successful");

            navigate("/login");

        } catch (error) {

    if (error.response) {

        alert(error.response.data);

    } else {

        alert("Registration Failed");

    }

}

    };

    return (

        <div
            className="d-flex justify-content-center align-items-center bg-light"
            style={{ minHeight: "100vh" }}
        >

            <div
                className="card shadow-sm border-0"
                style={{ width: "430px" }}
            >

                <div className="card-body p-4">

                    <h2 className="text-center mb-4">
                        Create Account
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                value={user.name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={user.email}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                className="form-control"
                                value={user.password}
                                onChange={handleChange}
                                required
                            />

                        </div>
                        <div className="mb-4">

    <label className="form-label">
        Confirm Password
    </label>

    <input
        type="password"
        name="confirmPassword"
        className="form-control"
        value={user.confirmPassword}
        onChange={handleChange}
        required
    />

</div>

                        <button className="btn btn-success w-100">
                            Register
                        </button>

                    </form>

                    <div className="text-center mt-3">

                        Already have an account?

                        <Link
                            to="/login"
                            className="ms-2"
                        >
                            Login
                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Register;