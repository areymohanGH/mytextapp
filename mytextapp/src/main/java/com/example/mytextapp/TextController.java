
package com.example.mytextapp;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class TextController {
    @GetMapping("/api/message")
    public String getMessage() {
        return "Hello! This message comes from Spring Boot.";
    }
}
