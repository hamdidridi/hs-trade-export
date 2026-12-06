package com.hstrade.api.service;

import com.hstrade.api.dto.AnalyticsSummaryDto;
import com.hstrade.api.dto.ClickEventDto;
import com.hstrade.api.entity.ClickEvent;
import com.hstrade.api.repository.ClickEventRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class AnalyticsService {

    private final ClickEventRepository repo;

    @Transactional
    public void track(ClickEventDto dto, String userAgent, String country) {
        ClickEvent event = ClickEvent.builder()
                .elementId(dto.elementId())
                .elementLabel(safe(dto.elementLabel(), 255))
                .page(dto.page())
                .sessionId(dto.sessionId())
                .locale(dto.locale())
                .country(country)
                .userAgent(safe(userAgent, 255))
                .referrer(safe(dto.referrer(), 500))
                .build();
        repo.save(event);
    }

    @Transactional(readOnly = true)
    public AnalyticsSummaryDto summary(Instant from, Instant to) {
        long total = repo.countByCreatedAtBetween(from, to);
        List<AnalyticsSummaryDto.Entry> top = repo.findTopElements(from, to).stream()
                .limit(20)
                .map(r -> new AnalyticsSummaryDto.Entry(r.getElementId(), r.getTotal()))
                .toList();
        List<AnalyticsSummaryDto.Entry> byPage = repo.findByPage(from, to).stream()
                .map(r -> new AnalyticsSummaryDto.Entry(r.getPage(), r.getTotal()))
                .toList();
        return new AnalyticsSummaryDto(total, from, to, top, byPage);
    }

    private static String safe(String s, int max) {
        if (s == null) return null;
        return s.length() > max ? s.substring(0, max) : s;
    }
}
