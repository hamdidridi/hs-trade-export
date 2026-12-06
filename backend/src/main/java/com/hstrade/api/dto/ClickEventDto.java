package com.hstrade.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ClickEventDto(
        @NotBlank @Size(max = 120) String elementId,
        @Size(max = 255) String elementLabel,
        @NotBlank @Size(max = 120) String page,
        @Size(max = 64)  String sessionId,
        @Size(max = 8)   String locale,
        @Size(max = 500) String referrer
) {}
