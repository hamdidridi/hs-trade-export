package com.hstrade.api.dto;

import java.time.Instant;
import java.util.List;

public record AnalyticsSummaryDto(
        long totalClicks,
        Instant from,
        Instant to,
        List<Entry> topElements,
        List<Entry> byPage
) {
    public record Entry(String key, long total) {}
}
