package com.hstrade.api.service;

import com.hstrade.api.dto.ContactMessageDto;
import com.hstrade.api.entity.ContactMessage;
import com.hstrade.api.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class ContactService {

    private final ContactMessageRepository repo;
    private final JavaMailSender mailSender;

    @Value("${hstrade.mail.from}")   private String from;
    @Value("${hstrade.mail.to}")     private String to;

    @Transactional
    public ContactMessage submit(ContactMessageDto dto, String ip) {
        ContactMessage saved = repo.save(ContactMessage.builder()
                .fullName(dto.fullName())
                .email(dto.email())
                .company(dto.company())
                .phone(dto.phone())
                .subject(dto.subject())
                .message(dto.message())
                .locale(dto.locale())
                .ipAddress(ip)
                .status(ContactMessage.Status.NEW)
                .build());
        sendNotification(saved);
        return saved;
    }

    private void sendNotification(ContactMessage m) {
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setFrom(from);
            mail.setTo(to);
            mail.setReplyTo(m.getEmail());
            mail.setSubject("[HS-Trade] " + m.getSubject());
            mail.setText("""
                    Nouveau message depuis hstradings.com

                    De     : %s <%s>
                    Société: %s
                    Tél    : %s
                    Sujet  : %s

                    ------------------------------
                    %s
                    ------------------------------
                    IP: %s | Locale: %s
                    """.formatted(
                    m.getFullName(), m.getEmail(),
                    nvl(m.getCompany()), nvl(m.getPhone()),
                    m.getSubject(), m.getMessage(),
                    nvl(m.getIpAddress()), nvl(m.getLocale())
            ));
            mailSender.send(mail);
        } catch (Exception e) {
            log.warn("Email notification failed for contact {}: {}", m.getId(), e.getMessage());
        }
    }

    private static String nvl(String s) { return s == null ? "-" : s; }
}
