CREATE DATABASE pediacare;
USE pediacare;
SELECT DATABASE();
CREATE TABLE vaccine (
    vaccine_id INT AUTO_INCREMENT PRIMARY KEY,
    vaccine_name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE vaccine_dose_schedule (
    schedule_id INT AUTO_INCREMENT PRIMARY KEY,
    vaccine_id INT NOT NULL,
    dose_number INT NOT NULL,
    recommended_age_days INT NOT NULL,

    FOREIGN KEY (vaccine_id)
    REFERENCES vaccine(vaccine_id),

    UNIQUE (vaccine_id, dose_number)
);

CREATE TABLE patient_vaccination (
    vaccination_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    schedule_id INT NOT NULL,
    vaccination_date DATE NOT NULL,
    batch_number VARCHAR(100),
    administered_by VARCHAR(100),
    remarks VARCHAR(255),

    FOREIGN KEY (schedule_id)
    REFERENCES vaccine_dose_schedule(schedule_id)
);

SHOW TABLES;