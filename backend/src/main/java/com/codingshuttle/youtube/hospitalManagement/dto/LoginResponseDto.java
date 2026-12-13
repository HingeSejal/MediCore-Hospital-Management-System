package com.codingshuttle.youtube.hospitalManagement.dto;

import lombok.*;

import java.util.Set;

/**
 * Returned to the client after a successful login.
 *
 * The React frontend uses `roles` to decide which dashboard to show:
 *   ADMIN   → /admin/dashboard
 *   DOCTOR  → /doctor/dashboard
 *   PATIENT → /patient/dashboard
 *
 * The JWT is stored in localStorage and sent as "Authorization: Bearer <jwt>"
 * on every subsequent API request.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginResponseDto {
    private String jwt;
    private Long userId;
    private String username;
    private Set<String> roles;  // e.g. ["ADMIN"], ["DOCTOR"], ["PATIENT"]
}
