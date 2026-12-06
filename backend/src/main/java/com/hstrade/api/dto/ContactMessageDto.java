package com.hstrade.api.dto;

import jakarta.validation.constraints.*;

public record ContactMessageDto(
        @NotBlank @Size(max = 150) String fullName,
        @NotBlank @Email @Size(max = 150) String email,
        @Size(max = 150) String company,
        @Size(max = 40)  String phone,
        @NotBlank @Size(max = 200) String subject,
        @NotBlank @Size(max = 5000) String message,
        @Size(max = 8)   String locale,
        @Size(max = 0, message = "invalid") String website  // honeypot: must stay empty
) {}
