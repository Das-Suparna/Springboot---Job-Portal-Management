package com.company.demo.controller;

import com.company.demo.model.Application;
import com.company.demo.service.ApplicationService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin
public class ApplicationController {

    @Autowired
    private ApplicationService service;
@PostMapping("/apply")
public Application apply(@RequestBody Application application) {
    System.out.println(application);
    return service.apply(application);
}


    @GetMapping
    public List<Application> getAllApplications() {
        return service.getAllApplications();
    }
}
