
package com.pediacare.backend.controller;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/vaccination-status")
@CrossOrigin(origins = "http://localhost:5173")
public class VaccinationStatusController {

    private final JdbcTemplate jdbcTemplate;

    public VaccinationStatusController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/{patientId}")
    public List<Map<String, Object>> getVaccinationStatus(
            @PathVariable int patientId,
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate dob) {

        String sql = """
            SELECT s.schedule_id, v.vaccine_name,
                   s.dose_number, s.recommended_age_months
            FROM vaccine_dose_schedule s
            JOIN vaccine v ON s.vaccine_id = v.vaccine_id
            ORDER BY v.vaccine_name, s.dose_number
            """;

        List<Map<String, Object>> schedules =
                jdbcTemplate.queryForList(sql);

        List<Map<String, Object>> result = new ArrayList<>();

        LocalDate today = LocalDate.now();

        for (Map<String, Object> dose : schedules) {

            int scheduleId =
                    ((Number) dose.get("schedule_id")).intValue();

            int recommendedAgeMonths =
                    ((Number) dose.get("recommended_age_months")).intValue();

            LocalDate dueDate = dob.plusMonths(recommendedAgeMonths);

            String checkSql = """
                SELECT COUNT(*)
                FROM patient_vaccination
                WHERE patient_id = ? AND schedule_id = ?
                """;

            Integer count = jdbcTemplate.queryForObject(
                    checkSql, Integer.class, patientId, scheduleId);

            String status;

            if (count != null && count > 0) {
                status = "Completed";
            } else if (dueDate.isBefore(today)) {
                status = "Overdue";
            } else if (!dueDate.isAfter(today.plusDays(30))) {
                status = "Upcoming";
            } else {
                status = "Pending";
            }

            dose.put("dueDate", dueDate);
            dose.put("status", status);

            result.add(dose);
        }

        return result;
    }
}
