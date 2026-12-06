
package com.pediacare.backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/vaccines")
@CrossOrigin(origins = "http://localhost:5173")
public class VaccineController {

    private final JdbcTemplate jdbcTemplate;

    public VaccineController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // Get all vaccines
    @GetMapping
    public List<Map<String, Object>> getVaccines() {

        String sql = "SELECT * FROM vaccine";

        return jdbcTemplate.queryForList(sql);
    }

    // Add a new vaccine
    @PostMapping
    public String addVaccine(@RequestBody Map<String, String> vaccine) {

        String sql = "INSERT INTO vaccine (vaccine_name, description) VALUES (?, ?)";

        jdbcTemplate.update(
            sql,
            vaccine.get("vaccineName"),
            vaccine.get("description")
        );

        return "Vaccine added successfully!";
    }
}
