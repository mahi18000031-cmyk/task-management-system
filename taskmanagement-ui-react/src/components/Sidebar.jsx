import { NavLink } from "react-router-dom";
function Sidebar() {
  return (
    <div
      className="bg-dark text-white d-flex flex-column"
      style={{
        width: "260px",
        minHeight: "100vh"
      }}
    >
      <div className="p-4 border-bottom">

        <h3 className="fw-bold text-center">
          <i className="bi bi-kanban-fill me-2"></i>
          TaskFlow
        </h3>

      </div>

      <ul className="nav flex-column p-3 flex-grow-1">

        <li className="nav-item">

        <NavLink
  to="/dashboard"
  className={({ isActive }) =>
    `nav-link mb-2 ${isActive ? "bg-primary text-white rounded" : "text-light"}`
  }
>
  <i className="bi bi-speedometer2 me-2"></i>
  Dashboard
</NavLink>

        </li>



<li className="nav-item">

        <NavLink
  to="/Profile"
  className={({ isActive }) =>
    `nav-link mb-2 ${isActive ? "bg-primary text-white rounded" : "text-light"}`
  }
>
  <i className="bi bi-speedometer2 me-2"></i>
  Profile
</NavLink>

        </li>



        <li className="nav-item">


           <NavLink
  to="/Tasks"
  className={({ isActive }) =>
    `nav-link mb-2 ${isActive ? "bg-primary text-white rounded" : "text-light"}`
  }
>
  <i className="bi bi-list-task me-2"></i>
  Tasks
</NavLink>

          

        </li>

        <li className="nav-item">


           <NavLink
  to="/Users"
  className={({ isActive }) =>
    `nav-link mb-2 ${isActive ? "bg-primary text-white rounded" : "text-light"}`
  }
>
   <i className="bi bi-people me-2"></i>
  Users
</NavLink>         

        </li>

        <li className="nav-item">

          <a
            href="#"
            className="nav-link text-light mb-2"
          >
            <i className="bi bi-bar-chart me-2"></i>

            Reports
          </a>

        </li>

        <li className="nav-item">

          <a
            href="#"
            className="nav-link text-light"
          >
            <i className="bi bi-gear me-2"></i>

            Settings
          </a>

        </li>

      </ul>

      <div className="p-3 border-top">

        <button className="btn btn-danger w-100">

          <i className="bi bi-box-arrow-right me-2"></i>

          Logout

        </button>

      </div>

    </div>
  );
}

export default Sidebar;