import { useState, useEffect } from "react";

function TaskForm({ onSave, selectedTask, isEditing }) {

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "Pending",
    dueDate: ""
  });

  useEffect(() => {
    if (selectedTask) {
      setTask(selectedTask);
    }
  }, [selectedTask]);

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(task);

    setTask({
      title: "",
      description: "",
      status: "Pending",
      dueDate: ""
    });
  };

  return (
    <div className="card shadow-sm border-0 mb-4">

      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">
          {isEditing ? "✏️ Update Task" : "➕ Add New Task"}
        </h4>
      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Title</label>

              <input
                type="text"
                className="form-control"
                name="title"
                value={task.title}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <label className="form-label">Status</label>

              <select
                className="form-select"
                name="status"
                value={task.status}
                onChange={handleChange}
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

            </div>

            <div className="col-12 mb-3">

              <label className="form-label">Description</label>

              <textarea
                className="form-control"
                rows="3"
                name="description"
                value={task.description}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label className="form-label">Due Date</label>

              <input
                type="date"
                className="form-control"
                name="dueDate"
                value={task.dueDate}
                onChange={handleChange}
              />

            </div>

          </div>

          <button className="btn btn-primary">

            {isEditing ? "Update Task" : "Save Task"}

          </button>

        </form>

      </div>

    </div>
  );
}

export default TaskForm;