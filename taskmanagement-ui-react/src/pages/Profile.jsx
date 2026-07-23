import { useEffect, useState } from "react";
import { getProfile } from "../services/authService";

function Profile() {

    const [user, setUser] = useState({
        name: "",
        email: "",
        role: "",
        phone: "",
        address: ""
    });

    const [editMode, setEditMode] = useState(false);

    useEffect(() => {

        const email = localStorage.getItem("email");

        getProfile(email)
            .then((response) => {
                setUser(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);


    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };


    return (

        <div className="container mt-4">

            <div className="card shadow border-0">

                <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">

                    <h5 className="mb-0">
                        Profile Information
                    </h5>

                    <button
                        className="btn btn-light btn-sm"
                        onClick={() => setEditMode(!editMode)}
                    >
                        {editMode ? "Cancel" : "Edit Profile"}
                    </button>

                </div>


                <div className="card-body p-4">


                    <div className="row">


                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Full Name
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="name"
                                value={user.name}
                                disabled={!editMode}
                                onChange={handleChange}
                            />

                        </div>



                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Email
                            </label>

                            <input
                                type="email"
                                className="form-control"
                                value={user.email}
                                disabled
                            />

                        </div>



                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Role
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={user.role}
                                disabled
                            />

                        </div>



                        <div className="col-md-6 mb-3">

                            <label className="form-label">
                                Phone Number
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="phone"
                                value={user.phone}
                                disabled={!editMode}
                                onChange={handleChange}
                            />

                        </div>



                        <div className="col-md-12 mb-3">

                            <label className="form-label">
                                Address
                            </label>

                            <textarea
                                className="form-control"
                                rows="3"
                                name="address"
                                value={user.address}
                                disabled={!editMode}
                                onChange={handleChange}
                            />

                        </div>


                    </div>


                    {
                        editMode &&

                        <button className="btn btn-primary">
                            Save Changes
                        </button>

                    }


                </div>

            </div>

        </div>

    );

}

export default Profile;