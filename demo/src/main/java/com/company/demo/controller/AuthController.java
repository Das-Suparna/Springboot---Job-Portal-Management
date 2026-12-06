/*

package com.company.demo.controller;
 

import com.company.demo.model.User;
import com.company.demo.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return authService.register(user);
    }

    @PostMapping("/login")
    public String login() {
        return "JWT_TOKEN";
    }
}

*/

package com.company.demo.controller;

import com.company.demo.model.User;
import com.company.demo.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    @Autowired
    private AuthService authService;

   @PostMapping("/register")
public ResponseEntity<?> register(@RequestBody User user) {
    try {
        // If role not provided, default to USER
        if (user.getRole() == null) {
         }

        User savedUser = authService.register(user);
        return ResponseEntity.ok(savedUser); 

    } catch (Exception e) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", "Registration failed: " + e.getMessage()));
    }
}

  @PostMapping("/login")
public Map<String, String> login(@RequestBody User user) {
    boolean valid = authService.login(user.getEmail(), user.getPassword());
    if (!valid) {
        throw new RuntimeException("INVALID_EMAIL_OR_PASSWORD");
    }
    return Map.of("token", "LOGIN_SUCCESS");
}

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return authService.getAllUsers();
    }
}
