package com.codingshuttle.youtube.hospitalManagement.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SignupResponseDto {
    private Long id;
    private String username;
}
