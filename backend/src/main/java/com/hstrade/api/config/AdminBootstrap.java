package com.hstrade.api.config;

import com.hstrade.api.entity.AdminUser;
import com.hstrade.api.repository.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class AdminBootstrap implements CommandLineRunner {

    private final AdminUserRepository repo;
    private final PasswordEncoder encoder;

    @Value("${hstrade.admin.bootstrap-username}") private String username;
    @Value("${hstrade.admin.bootstrap-password}") private String password;

    @Override
    public void run(String... args) {
        if (repo.count() == 0) {
            AdminUser u = AdminUser.builder()
                    .username(username)
                    .passwordHash(encoder.encode(password))
                    .role("ADMIN")
                    .enabled(true)
                    .build();
            repo.save(u);
            log.info("Bootstrap admin user created: {}", username);
        }
    }
}
