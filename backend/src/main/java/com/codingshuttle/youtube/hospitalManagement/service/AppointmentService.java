package com.codingshuttle.youtube.hospitalManagement.service;

import com.codingshuttle.youtube.hospitalManagement.dto.AppointmentResponseDto;
import com.codingshuttle.youtube.hospitalManagement.dto.CreateAppointmentRequestDto;
import com.codingshuttle.youtube.hospitalManagement.dto.DoctorResponseDto;
import com.codingshuttle.youtube.hospitalManagement.entity.Appointment;
import com.codingshuttle.youtube.hospitalManagement.entity.Doctor;
import com.codingshuttle.youtube.hospitalManagement.entity.Patient;
import com.codingshuttle.youtube.hospitalManagement.entity.User;
import com.codingshuttle.youtube.hospitalManagement.repository.AppointmentRepository;
import com.codingshuttle.youtube.hospitalManagement.repository.DoctorRepository;
import com.codingshuttle.youtube.hospitalManagement.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final ModelMapper modelMapper;

    @Transactional
    public AppointmentResponseDto createNewAppointment(CreateAppointmentRequestDto requestDto) {
        Doctor doctor = doctorRepository.findById(requestDto.getDoctorId())
                .orElseThrow(() -> new IllegalArgumentException("Doctor not found with id: " + requestDto.getDoctorId()));

        Patient patient = patientRepository.findById(requestDto.getPatientId())
                .orElseThrow(() -> new IllegalArgumentException("Patient not found with id: " + requestDto.getPatientId()));

        // Overlapping appointment check enhancement
        boolean isOccupied = appointmentRepository.existsByDoctorAndAppointmentTime(doctor, requestDto.getAppointmentTime());
        if (isOccupied) {
            throw new IllegalStateException("Doctor " + doctor.getName() + " already has an appointment scheduled at " + requestDto.getAppointmentTime());
        }

        Appointment appointment = Appointment.builder()
                .doctor(doctor)
                .patient(patient)
                .appointmentTime(requestDto.getAppointmentTime())
                .reason(requestDto.getReason())
                .build();

        Appointment savedAppointment = appointmentRepository.save(appointment);

        AppointmentResponseDto responseDto = modelMapper.map(savedAppointment, AppointmentResponseDto.class);
        responseDto.setDoctor(modelMapper.map(doctor, DoctorResponseDto.class));
        responseDto.setPatientId(patient.getId());
        responseDto.setPatientName(patient.getName());
        return responseDto;
    }

    public List<AppointmentResponseDto> getAppointmentsOfDoctor(User doctorUser) {
        Doctor doctor = doctorRepository.findByUser(doctorUser)
                .orElseThrow(() -> new IllegalArgumentException("Doctor record not found for user: " + doctorUser.getUsername()));

        return appointmentRepository.findByDoctor(doctor).stream()
                .map(appointment -> {
                    AppointmentResponseDto dto = modelMapper.map(appointment, AppointmentResponseDto.class);
                    dto.setDoctor(modelMapper.map(appointment.getDoctor(), DoctorResponseDto.class));
                    dto.setPatientId(appointment.getPatient().getId());
                    dto.setPatientName(appointment.getPatient().getName());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    public List<AppointmentResponseDto> getAppointmentsOfPatient(User patientUser) {
        Patient patient = patientRepository.findByUser(patientUser)
                .orElseThrow(() -> new IllegalArgumentException("Patient record not found for user: " + patientUser.getUsername()));

        return appointmentRepository.findByPatient(patient).stream()
                .map(appointment -> {
                    AppointmentResponseDto dto = modelMapper.map(appointment, AppointmentResponseDto.class);
                    dto.setDoctor(modelMapper.map(appointment.getDoctor(), DoctorResponseDto.class));
                    dto.setPatientId(appointment.getPatient().getId());
                    dto.setPatientName(appointment.getPatient().getName());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    @Transactional
    public AppointmentResponseDto reAssignAppointmentToAnotherDoctor(Long appointmentId, Long newDoctorId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new IllegalArgumentException("Appointment not found with id: " + appointmentId));

        Doctor newDoctor = doctorRepository.findById(newDoctorId)
                .orElseThrow(() -> new IllegalArgumentException("Doctor not found with id: " + newDoctorId));

        appointment.setDoctor(newDoctor);
        Appointment updatedAppointment = appointmentRepository.save(appointment);

        AppointmentResponseDto responseDto = modelMapper.map(updatedAppointment, AppointmentResponseDto.class);
        responseDto.setDoctor(modelMapper.map(newDoctor, DoctorResponseDto.class));
        responseDto.setPatientId(appointment.getPatient().getId());
        responseDto.setPatientName(appointment.getPatient().getName());
        return responseDto;
    }
}
