/*

package com.company.demo.controller;
 
import com.company.demo.model.Job;
import com.company.demo.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    @Autowired
    private JobService jobService;

    @PostMapping
public Job create(@RequestBody Job job) {
    try {
        return jobService.save(job);
    } catch (Exception e) {
        e.printStackTrace(); // this will show the exact cause in console
        throw e;
    }
}


    @GetMapping
    public List<Job> getAll() {
        return jobService.findAll();
    }

    @GetMapping("/{id}")
public Job getById(@PathVariable Long id) {
    return jobService.findById(id)
            .orElseThrow(() -> new RuntimeException("Job not found"));
}

}

*/


package com.company.demo.controller;

import com.company.demo.model.Job;
import com.company.demo.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:3000")  
public class JobController {

    @Autowired
    private JobService jobService;

    // CREATE
    @PostMapping
    public Job create(@RequestBody Job job) {
        return jobService.save(job);
    }

    // READ ALL
    @GetMapping
    public List<Job> getAll() {
        return jobService.findAll();
    }

    // READ BY ID
    @GetMapping("/{id}")
    public Job getById(@PathVariable Long id) {
        return jobService.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
    }

    // UPDATE
    @PutMapping("/{id}")
    public Job update(@PathVariable Long id, @RequestBody Job updatedJob) {
        Job job = jobService.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        job.setTitle(updatedJob.getTitle());
        job.setCompanyName(updatedJob.getCompanyName());
        job.setLocation(updatedJob.getLocation());
        job.setSalary(updatedJob.getSalary());
        job.setSkills(updatedJob.getSkills());
        job.setVacancies(updatedJob.getVacancies());
        job.setExperienceLevel(updatedJob.getExperienceLevel());
        job.setWorkMode(updatedJob.getWorkMode());

        return jobService.save(job);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        jobService.deleteById(id);
    }
}
