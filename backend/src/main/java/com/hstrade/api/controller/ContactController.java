package com.hstrade.api.controller;

import com.hstrade.api.dto.ContactMessageDto;
import com.hstrade.api.service.ContactService;
import com.hstrade.api.service.RateLimiterService;
import com.hstrade.api.util.RequestUtils;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;
    private final RateLimiterService rateLimiter;

    @PostMapping
    public ResponseEntity<?> submit(@Valid @RequestBody ContactMessageDto dto,
                                    HttpServletRequest req) {
        String ip = RequestUtils.clientIp(req);
        if (!rateLimiter.allowContact(ip)) {
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                    .body(Map.of("error", "rate_limited"));
        }
        var saved = contactService.submit(dto, ip);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("id", saved.getId(), "status", "received"));
    }
}
