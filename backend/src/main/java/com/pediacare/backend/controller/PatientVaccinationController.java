
package com.pediacare.backend.controller;

import java.sql.Date;
import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/vaccinations")
@CrossOrigin(origins = "http://localhost:5173")
public class PatientVaccinationController {

    private final JdbcTemplate jdbcTemplate;

    public PatientVaccinationController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // Add a vaccination record
    @PostMapping
    public String addVaccination(@RequestBody Map<String, Object> record) {

        String sql = """
            INSERT INTO patient_vaccination
            (patient_id, schedule_id, vaccination_date,
             batch_number, administered_by, remarks)
            VALUES (?, ?, ?, ?, ?, ?)
            """;

        jdbcTemplate.update(
            sql,
            Integer.parseInt(record.get("patientId").toString()),
            Integer.parseInt(record.get("scheduleId").toString()),
            Date.valueOf(record.get("vaccinationDate").toString()),
            record.get("batchNumber"),
            record.get("administeredBy"),
            record.get("remarks")
        );

        return "Vaccination record added successfully!";
    }

    // Get vaccination records for a particular patient
    @GetMapping("/patient/{patientId}")
    public List<Map<String, Object>> getPatientVaccinations(
            @PathVariable int patientId) {

        String sql = """
            SELECT pv.vaccination_id, pv.patient_id,
                   v.vaccine_name, s.dose_number,
                   pv.vaccination_date, pv.batch_number,
                   pv.administered_by, pv.remarks
            FROM patient_vaccination pv
            JOIN vaccine_dose_schedule s
                ON pv.schedule_id = s.schedule_id
            JOIN vaccine v
                ON s.vaccine_id = v.vaccine_id
            WHERE pv.patient_id = ?
            ORDER BY pv.vaccination_date
            """;

        return jdbcTemplate.queryForList(sql, patientId);
    }
}
