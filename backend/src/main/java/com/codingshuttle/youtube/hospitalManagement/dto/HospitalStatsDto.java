package com.codingshuttle.youtube.hospitalManagement.dto;

import lombok.*;

/**
 * Returned by GET /api/v1/admin/stats
 * Provides real counts from the database for the Admin dashboard metric cards.
 * All values are derived from repository.count() — never hardcoded.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HospitalStatsDto {
    private long totalDoctors;
    private long totalPatients;
    private long totalAppointments;
}
