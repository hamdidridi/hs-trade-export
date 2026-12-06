package com.hstrade.api.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "click_event")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ClickEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "element_id", nullable = false, length = 120)
    private String elementId;

    @Column(name = "element_label", length = 255)
    private String elementLabel;

    @Column(nullable = false, length = 120)
    private String page;

    @Column(name = "session_id", length = 64)
    private String sessionId;

    @Column(length = 8)
    private String locale;

    @Column(length = 2)
    private String country;

    @Column(name = "user_agent", length = 255)
    private String userAgent;

    @Column(length = 500)
    private String referrer;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() {
        if (createdAt == null) createdAt = Instant.now();
    }
}
