package com.rishu.taskmanagementsystem.controller;

import com.rishu.taskmanagementsystem.entity.Task;
import com.rishu.taskmanagementsystem.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.rishu.taskmanagementsystem.dto.TaskDTO;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import java.util.List;

@RestController
@RequestMapping("/tasks")
// @CrossOrigin(origins = "http://localhost:3000")
public class TaskController {

    @Autowired
    private TaskService taskService;

    // Get all tasks
    @GetMapping
    public List<Task> getAllTasks() {
        return taskService.getAllTasks();
    }

    // Create a new task
    @PostMapping
public Task createTask(@Valid @RequestBody TaskDTO taskDTO) {
    return taskService.saveTask(taskDTO);
}
    @PutMapping("/{id}")
public Task updateTask(@PathVariable Long id, @RequestBody Task task) {
    return taskService.updateTask(id, task);
}
@DeleteMapping("/{id}")
public String deleteTask(@PathVariable Long id) {

    taskService.deleteTask(id);

    return "Task deleted successfully.";
}
@GetMapping("/search")
public List<Task> searchTasks(@RequestParam String title) {
    return taskService.searchTasks(title);
}
@GetMapping("/page")
public Page<Task> getTasks(
        @RequestParam int page,
        @RequestParam int size,
        @RequestParam String sortBy) {

    return taskService.getTasks(page, size, sortBy);
}
}