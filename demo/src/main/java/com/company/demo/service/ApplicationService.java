/*

package com.company.demo.service;

import com.company.demo.model.Application;
import com.company.demo.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository repository;

     public Application apply(Application application) {
        return repository.save(application);
    }

    public List<Application> getAllApplications() {
        return repository.findAll();
    }
}


*/

package com.company.demo.service;

import com.company.demo.model.Application;
import com.company.demo.repository.ApplicationRepository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository repository;

    public Application apply(Application application) {
        // No checks, just save
        return repository.save(application);
    }

     public List<Application> getAllApplications() {
        return repository.findAll();
    }
}
