package com.rishu.taskmanagementsystem.controller;

import com.rishu.taskmanagementsystem.dto.RegisterRequest;
import com.rishu.taskmanagementsystem.entity.User;
import com.rishu.taskmanagementsystem.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.rishu.taskmanagementsystem.dto.LoginRequest;
import com.rishu.taskmanagementsystem.dto.LoginResponse;
@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User register(@Valid @RequestBody RegisterRequest request) {

        return userService.register(request);
    }
 @PostMapping("/login")
public LoginResponse login(@Valid @RequestBody LoginRequest request) {

    return userService.login(request);

}
@GetMapping("/profile")
public User getProfile(@RequestParam String email) {

    return userService.getProfile(email);

}
}