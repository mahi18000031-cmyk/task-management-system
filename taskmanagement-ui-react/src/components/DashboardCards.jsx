function DashboardCards({
  totalTasks,
  completedTasks,
  pendingTasks,
  inProgressTasks,
}) {
  return (
    <div className="row mb-4">

      <div className="col-lg-3 col-md-6 mb-3">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-body text-center">
            <h6 className="text-muted">Total Tasks</h6>
            <h2 className="fw-bold text-primary">{totalTasks}</h2>
          </div>
        </div>
      </div>

      <div className="col-lg-3 col-md-6 mb-3">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-body text-center">
            <h6 className="text-muted">Completed</h6>
            <h2 className="fw-bold text-success">{completedTasks}</h2>
          </div>
        </div>
      </div>

      <div className="col-lg-3 col-md-6 mb-3">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-body text-center">
            <h6 className="text-muted">Pending</h6>
            <h2 className="fw-bold text-warning">{pendingTasks}</h2>
          </div>
        </div>
      </div>

      <div className="col-lg-3 col-md-6 mb-3">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-body text-center">
            <h6 className="text-muted">In Progress</h6>
            <h2 className="fw-bold text-info">{inProgressTasks}</h2>
          </div>
        </div>
      </div>

    </div>
  );
}

export default DashboardCards;