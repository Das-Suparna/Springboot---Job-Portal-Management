
/*

package com.company.demo.service;

 
import com.company.demo.model.Job;
import com.company.demo.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    public Job save(Job job) {
        return jobRepository.save(job);
    }

    public List<Job> findAll() {
        return jobRepository.findAll();
    }
}
*/

/*

package   com.company.demo.service;

import com.company.demo.model.Job;
import com.company.demo.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    public Job save(Job job) {
        return jobRepository.save(job); // no recruiter required
    }

    public List<Job> findAll() {
        return jobRepository.findAll();
    }

    public Optional<Job> findById(Long id) {
    return jobRepository.findById(id);
}

}

*/


package   com.company.demo.service;

import com.company.demo.model.Job;
import com.company.demo.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    public Job save(Job job) {
        return jobRepository.save(job);  
    }

    public void deleteById(Long id) {
    jobRepository.deleteById(id);
}


    public List<Job> findAll() {
        return jobRepository.findAll();
    }

    public Optional<Job> findById(Long id) {
    return jobRepository.findById(id);
}

}
