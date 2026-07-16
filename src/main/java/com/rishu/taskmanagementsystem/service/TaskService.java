package com.rishu.taskmanagementsystem.service;

import com.rishu.taskmanagementsystem.entity.Task;
import com.rishu.taskmanagementsystem.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.rishu.taskmanagementsystem.dto.TaskDTO;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    // Get all tasks
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    // Save task
    public Task saveTask(TaskDTO taskDTO) {

    Task task = new Task();

    task.setTitle(taskDTO.getTitle());
    task.setDescription(taskDTO.getDescription());
    task.setStatus(taskDTO.getStatus());
    task.setDueDate(taskDTO.getDueDate());

    return taskRepository.save(task);
}
    public Task updateTask(Long id, Task updatedTask) {

    Task task = taskRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Task not found"));

    task.setTitle(updatedTask.getTitle());
    task.setDescription(updatedTask.getDescription());
    task.setStatus(updatedTask.getStatus());
    task.setDueDate(updatedTask.getDueDate());

    return taskRepository.save(task);
}
public void deleteTask(Long id) {

    Task task = taskRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Task not found"));

    taskRepository.delete(task);
}
public List<Task> searchTasks(String title) {
    return taskRepository.findByTitleContainingIgnoreCase(title);
}
public Page<Task> getTasks(int page, int size, String sortBy) {

    Pageable pageable = PageRequest.of(
            page,
            size,
            Sort.by(sortBy).ascending());

    return taskRepository.findAll(pageable);
}
}