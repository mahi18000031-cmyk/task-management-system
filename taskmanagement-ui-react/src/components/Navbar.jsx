import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const name = localStorage.getItem("name");
    const email = localStorage.getItem("email");
    const role = localStorage.getItem("role");

    const handleLogout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <nav className="navbar bg-white shadow-sm px-4">

            <h4 className="fw-bold mb-0">
                Dashboard
            </h4>

            <div className="d-flex align-items-center">

                <div className="text-end me-3">

                    <div className="fw-bold">
                        {name}
                    </div>

                    <small className="text-muted d-block">
                        {email}
                    </small>

                    <small className="badge bg-primary mt-1">
                        {role}
                    </small>

                </div>

                <img
                    src={`https://ui-avatars.com/api/?name=${name}&background=0D6EFD&color=fff`}
                    alt="User"
                    className="rounded-circle me-3"
                    width="45"
                    height="45"
                />

                <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );
}

export default Navbar;