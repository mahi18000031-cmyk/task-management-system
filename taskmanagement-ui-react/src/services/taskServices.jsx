import axios from "axios";

const BASE_URL = "http://localhost:8080/tasks";

export const getAllTasks = async () => {
    try {
        const response = await axios.get(BASE_URL);
        console.log("Success:", response);
        return response;
    } catch (error) {
        console.log("Status:", error.response?.status);
        console.log("Data:", error.response?.data);
        console.log("Headers:", error.response?.headers);
        console.log("Full Error:", error);
        throw error;
    }
};


export const createTask = (task) => {
    return axios.post(BASE_URL, task);
};
export const deleteTask = (id) => {
    return axios.delete(`${BASE_URL}/${id}`);
};
export const updateTask = (id, task) => {
    return axios.put(`${BASE_URL}/${id}`, task);
};
export const searchTasks = (title) => {
    return axios.get(`${BASE_URL}/search?title=${title}`);
};
export const getTasksByPage = (page, size, sortBy) => {
    return axios.get(
        `${BASE_URL}/page?page=${page}&size=${size}&sortBy=${sortBy}`
    );
};