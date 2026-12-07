package com.hstrade.api.controller;

import com.hstrade.api.dto.AnalyticsSummaryDto;
import com.hstrade.api.entity.ContactMessage;
import com.hstrade.api.repository.ContactMessageRepository;
import com.hstrade.api.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminAnalyticsController {

    private final AnalyticsService analyticsService;
    private final ContactMessageRepository contactRepo;

    @GetMapping("/analytics/summary")
    public AnalyticsSummaryDto summary(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant to) {
        Instant now = Instant.now();
        Instant fromEff = from != null ? from : now.minus(30, ChronoUnit.DAYS);
        Instant toEff   = to   != null ? to   : now;
        return analyticsService.summary(fromEff, toEff);
    }

    @GetMapping("/contact")
    public List<ContactMessage> listContact(@RequestParam(defaultValue = "NEW") ContactMessage.Status status) {
        return contactRepo.findByStatusOrderByCreatedAtDesc(status);
    }

    @PatchMapping("/contact/{id}")
    public ResponseEntity<ContactMessage> updateStatus(@PathVariable Long id, @RequestParam ContactMessage.Status status) {
        return contactRepo.findById(id)
                .map(msg -> {
                    msg.setStatus(status);
                    return ResponseEntity.ok(contactRepo.save(msg));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
