/*
package com.company.demo.model;

 
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String skills;
    private String location;
    private String salary;
    private String companyName;

    @ManyToOne
    private User postedBy;
}
*/

package com.company.demo.model;

 
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "job")
@Data
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private String companyName;

    private String location;

    private String salary;

    private String skills;

    @Column(nullable = false)
    private Integer vacancies = 1;

     @Enumerated(EnumType.STRING)
    @Column(name = "experience_level", nullable = false)
    private ExperienceLevel experienceLevel;

    @Enumerated(EnumType.STRING)
    @Column(name = "work_mode", nullable = false)
    private WorkMode workMode;
    
   @ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "posted_by_id", nullable = true)  
@JsonIgnore
private User recruiter;


    @Column(updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
