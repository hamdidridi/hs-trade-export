package com.hstrade.api.service;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RateLimiterService {

    private final Map<String, Bucket> analyticsBuckets = new ConcurrentHashMap<>();
    private final Map<String, Bucket> contactBuckets   = new ConcurrentHashMap<>();

    public boolean allowAnalytics(String ip) {
        return analyticsBuckets
                .computeIfAbsent(ip, k -> newBucket(100, Duration.ofMinutes(1)))
                .tryConsume(1);
    }

    public boolean allowContact(String ip) {
        return contactBuckets
                .computeIfAbsent(ip, k -> newBucket(5, Duration.ofMinutes(1)))
                .tryConsume(1);
    }

    private Bucket newBucket(long capacity, Duration refill) {
        return Bucket.builder()
                .addLimit(Bandwidth.builder().capacity(capacity).refillGreedy(capacity, refill).build())
                .build();
    }
}
