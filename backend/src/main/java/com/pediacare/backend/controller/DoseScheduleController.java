package com.pediacare.backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/schedules")
@CrossOrigin(origins = "http://localhost:5173")
public class DoseScheduleController {

    private final JdbcTemplate jdbcTemplate;

    public DoseScheduleController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // Get all dose schedules
    @GetMapping
    public List<Map<String, Object>> getSchedules() {

        String sql = """
            SELECT s.schedule_id, v.vaccine_name,
                   s.dose_number, s.recommended_age_months
            FROM vaccine_dose_schedule s
            JOIN vaccine v ON s.vaccine_id = v.vaccine_id
            ORDER BY v.vaccine_name, s.dose_number
            """;

        return jdbcTemplate.queryForList(sql);
    }

    // Add a dose schedule
    @PostMapping
    public String addSchedule(@RequestBody Map<String, Integer> schedule) {

        String sql = """
            INSERT INTO vaccine_dose_schedule
            (vaccine_id, dose_number, recommended_age_months)
            VALUES (?, ?, ?)
            """;

        jdbcTemplate.update(
            sql,
            schedule.get("vaccineId"),
            schedule.get("doseNumber"),
            schedule.get("recommendedAgeMonths")
        );

        return "Dose schedule added successfully!";
    }
}