package com.example.demo.controller;

import com.example.demo.Student;
import com.example.demo.StudentRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {

    private final StudentRepository repo;

    // Constructor-based Dependency Injection (Best Practice)
    public StudentController(StudentRepository repo) {
        this.repo = repo;
    }

    // Create Student (POST)
    @PostMapping
    public Student addStudent(@RequestBody Student student) {
        return repo.save(student);
    }

    // Get All Students (GET)
    @GetMapping
    public List<Student> getAllStudents() {
        return repo.findAll();
    }

    // Delete Student by ID (DELETE)
    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable Long id) {
        repo.deleteById(id);
        return "Deleted Successfully!";
    }
}
