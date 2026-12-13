package com.codingshuttle.youtube.hospitalManagement.controller;

import com.codingshuttle.youtube.hospitalManagement.dto.DoctorResponseDto;
import com.codingshuttle.youtube.hospitalManagement.dto.HospitalStatsDto;
import com.codingshuttle.youtube.hospitalManagement.dto.OnboardDoctorRequestDto;
import com.codingshuttle.youtube.hospitalManagement.dto.PatientResponseDto;
import com.codingshuttle.youtube.hospitalManagement.repository.AppointmentRepository;
import com.codingshuttle.youtube.hospitalManagement.repository.DoctorRepository;
import com.codingshuttle.youtube.hospitalManagement.repository.PatientRepository;
import com.codingshuttle.youtube.hospitalManagement.service.DoctorService;
import com.codingshuttle.youtube.hospitalManagement.service.PatientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.annotation.Secured;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * All endpoints in this controller require ROLE_ADMIN.
 * The @Secured annotation at the class level enforces this for every method.
 * Spring Security rejects any non-admin request before it reaches the method body.
 */
@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
@Secured("ROLE_ADMIN")
public class AdminController {

    private final PatientService patientService;
    private final DoctorService doctorService;

    // Repositories are injected here only for count() calls in the stats endpoint.
    // Business logic stays in the service layer.
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;

    /**
     * GET /api/v1/admin/stats
     * Returns real counts from the database for the Admin dashboard cards.
     * Example response: { "totalDoctors": 3, "totalPatients": 12, "totalAppointments": 47 }
     * If the database is empty, all values are 0.
     */
    @GetMapping("/stats")
    public ResponseEntity<HospitalStatsDto> getHospitalStats() {
        HospitalStatsDto stats = HospitalStatsDto.builder()
                .totalDoctors(doctorRepository.count())
                .totalPatients(patientRepository.count())
                .totalAppointments(appointmentRepository.count())
                .build();
        return ResponseEntity.ok(stats);
    }

    /**
     * GET /api/v1/admin/patients?page=0&size=10
     * Returns a paginated list of all patients in the system.
     * Pagination prevents loading thousands of records at once.
     */
    @GetMapping("/patients")
    public ResponseEntity<Page<PatientResponseDto>> getAllPatients(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(patientService.getAllPatients(pageable));
    }

    /**
     * GET /api/v1/admin/doctors
     * Returns all doctors — used by the Admin to see who is on staff.
     */
    @GetMapping("/doctors")
    public ResponseEntity<List<DoctorResponseDto>> getAllDoctors() {
        return ResponseEntity.ok(doctorService.getAllDoctors());
    }

    /**
     * POST /api/v1/admin/onBoardNewDoctor
     * Promotes an existing registered user to a Doctor role.
     * The user must have signed up first via /auth/signup.
     * After this call, the user's role changes to DOCTOR and a Doctor profile is created.
     */
    @PostMapping("/onBoardNewDoctor")
    public ResponseEntity<DoctorResponseDto> onBoardNewDoctor(@Valid @RequestBody OnboardDoctorRequestDto requestDto) {
        DoctorResponseDto doctorResponseDto = doctorService.onBoardNewDoctor(requestDto);
        return new ResponseEntity<>(doctorResponseDto, HttpStatus.CREATED);
    }
}
