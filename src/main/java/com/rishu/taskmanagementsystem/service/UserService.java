package com.rishu.taskmanagementsystem.service;

import com.rishu.taskmanagementsystem.dto.RegisterRequest;
import com.rishu.taskmanagementsystem.entity.User;
import com.rishu.taskmanagementsystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import com.rishu.taskmanagementsystem.dto.LoginRequest;
import java.util.Optional;
import com.rishu.taskmanagementsystem.dto.LoginResponse;
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Autowired
private JwtService jwtService;

    public User register(RegisterRequest request) {
        Optional<User> existingUser =
        userRepository.findByEmail(request.getEmail());

if (existingUser.isPresent()) {
    throw new RuntimeException("Email already registered");
}

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());

        // Password Encrypt
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        user.setRole("USER");

        return userRepository.save(user);
    }
    public LoginResponse login(LoginRequest request) {

    Optional<User> optionalUser = userRepository.findByEmail(request.getEmail());

    if (optionalUser.isEmpty()) {
        throw new RuntimeException("User not found");
    }

    User user = optionalUser.get();

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
        throw new RuntimeException("Invalid password");
    }

    String token = jwtService.generateToken(user.getEmail());

    return new LoginResponse(
            token,
            user.getName(),
            user.getEmail(),
            user.getRole()
    );
}
public User getProfile(String email) {

    return userRepository
            .findByEmail(email)
            .orElseThrow(() ->
                    new RuntimeException("User not found"));

}
}