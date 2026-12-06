package com.hstrade.api.controller;

import com.hstrade.api.dto.ClickEventDto;
import com.hstrade.api.service.AnalyticsService;
import com.hstrade.api.service.RateLimiterService;
import com.hstrade.api.util.RequestUtils;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;
    private final RateLimiterService rateLimiter;

    @PostMapping("/click")
    public ResponseEntity<Void> track(@Valid @RequestBody ClickEventDto dto,
                                      HttpServletRequest req) {
        String ip = RequestUtils.clientIp(req);
        if (!rateLimiter.allowAnalytics(ip)) {
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).build();
        }
        String country = req.getHeader("CF-IPCountry");
        String ua = req.getHeader("User-Agent");
        analyticsService.track(dto, ua, country);
        return ResponseEntity.accepted().build();
    }
}
