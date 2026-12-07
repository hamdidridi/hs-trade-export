package com.hstrade.api.controller;

import com.hstrade.api.dto.LoginDto;
import com.hstrade.api.dto.TokenDto;
import com.hstrade.api.repository.AdminUserRepository;
import com.hstrade.api.security.JwtService;
import com.hstrade.api.service.RateLimiterService;
import com.hstrade.api.util.RequestUtils;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/auth")
@RequiredArgsConstructor
public class AdminAuthController {

    private final AdminUserRepository userRepo;
    private final PasswordEncoder encoder;
    private final JwtService jwt;
    private final RateLimiterService rateLimiter;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginDto dto, HttpServletRequest req) {
        String ip = RequestUtils.clientIp(req);
        if (!rateLimiter.allowAdminLogin(ip)) {
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                    .body(Map.of("error", "rate_limited"));
        }

        var userOpt = userRepo.findByUsername(dto.username());
        if (userOpt.isPresent()) {
            var u = userOpt.get();
            if (u.getEnabled() && encoder.matches(dto.password(), u.getPasswordHash())) {
                return ResponseEntity.ok(new TokenDto(
                        jwt.generate(u.getUsername(), u.getRole()),
                        jwt.expirationMs() / 1000,
                        u.getUsername(),
                        u.getRole()));
            }
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("error", "invalid_credentials"));
    }
}
