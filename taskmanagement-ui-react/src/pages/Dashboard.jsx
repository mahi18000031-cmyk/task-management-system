import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import SearchBar from "../components/SearchBar";
import TaskForm from "../components/TaskForm";
import TaskTable from "../components/TaskTable";
import Pagination from "../components/Pagination";
import Layout from "../components/Layout";
import {
  createTask,
  updateTask,
  deleteTask,
  searchTasks,
  getTasksByPage,
} from "../services/taskServices";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchText, setSearchText] = useState("");

  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [totalPages, setTotalPages] = useState(0);

  const loadTasks = () => {

    getTasksByPage(page, size, "id")
      .then((response) => {

        setTasks(response.data.content);
        setTotalPages(response.data.totalPages);

      })
      .catch((error) => console.error(error));

  };

  useEffect(() => {

    loadTasks();

  }, [page]);

  const handleSearch = (value) => {

    setSearchText(value);

    if (value.trim() === "") {
      loadTasks();
      return;
    }

    searchTasks(value)
      .then((response) => {

        setTasks(response.data);

      })
      .catch((error) => console.error(error));

  };

  const saveTask = (task) => {

    createTask(task)
      .then(() => {

        loadTasks();
        alert("Task Added Successfully");

      });

  };

  const removeTask = (id) => {

    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    deleteTask(id)
      .then(() => {

        loadTasks();
        alert("Task Deleted Successfully");

      });

  };

  const editTask = (task) => {

    setSelectedTask(task);
    setIsEditing(true);

  };

  const updateExistingTask = (task) => {

    updateTask(selectedTask.id, task)
      .then(() => {

        loadTasks();
        setSelectedTask(null);
        setIsEditing(false);

        alert("Task Updated Successfully");

      });

  };

  const totalTasks = tasks.length;

  const completedTasks =
    tasks.filter(task => task.status === "Completed").length;

  const pendingTasks =
    tasks.filter(task => task.status === "Pending").length;

  const inProgressTasks =
    tasks.filter(task => task.status === "In Progress").length;

  return (
    <Layout>

        <DashboardCards
            totalTasks={totalTasks}
            completedTasks={completedTasks}
            pendingTasks={pendingTasks}
            inProgressTasks={inProgressTasks}
        />

        <SearchBar
            searchText={searchText}
            handleSearch={handleSearch}
        />

        <TaskForm
            onSave={isEditing ? updateExistingTask : saveTask}
            selectedTask={selectedTask}
            isEditing={isEditing}
        />

        <TaskTable
            tasks={tasks}
            editTask={editTask}
            removeTask={removeTask}
        />

        <Pagination
            page={page}
            totalPages={totalPages}
            setPage={setPage}
        />

    </Layout>
);

}

export default Dashboard;