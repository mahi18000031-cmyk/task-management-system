function TaskTable({ tasks, editTask, removeTask }) {
  return (
    <div className="card shadow-sm border-0 mt-4">
      <div className="card-header bg-white">
        <h5 className="mb-0 fw-bold">Task List</h5>
      </div>

      <div className="card-body p-0">

        <table className="table table-hover mb-0">

          <thead className="table-dark">

            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Due Date</th>
              <th width="170">Action</th>
            </tr>

          </thead>

          <tbody>

            {tasks.length === 0 ? (

              <tr>
                <td colSpan="6" className="text-center py-4">
                  No Tasks Found
                </td>
              </tr>

            ) : (

              tasks.map((task) => (

                <tr key={task.id}>

                  <td>{task.id}</td>

                  <td>{task.title}</td>

                  <td>{task.description}</td>

                  <td>

                    <span
                      className={`badge ${
                        task.status === "Completed"
                          ? "bg-success"
                          : task.status === "In Progress"
                          ? "bg-primary"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {task.status}
                    </span>

                  </td>

                  <td>{task.dueDate}</td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => editTask(task)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeTask(task.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>
    </div>
  );
}

export default TaskTable;