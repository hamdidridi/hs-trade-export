package com.hstrade.api.service;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RateLimiterService {

    private static final int MAX_TRACKED_IPS = 10_000;

    private final Map<String, Bucket> analyticsBuckets  = new ConcurrentHashMap<>();
    private final Map<String, Bucket> contactBuckets    = new ConcurrentHashMap<>();
    private final Map<String, Bucket> adminLoginBuckets = new ConcurrentHashMap<>();

    public boolean allowAnalytics(String ip) {
        return tryConsume(analyticsBuckets, ip, 100, Duration.ofMinutes(1));
    }

    public boolean allowContact(String ip) {
        return tryConsume(contactBuckets, ip, 5, Duration.ofMinutes(1));
    }

    public boolean allowAdminLogin(String ip) {
        return tryConsume(adminLoginBuckets, ip, 5, Duration.ofMinutes(1));
    }

    private boolean tryConsume(Map<String, Bucket> map, String ip, long capacity, Duration refill) {
        if (map.size() >= MAX_TRACKED_IPS) {
            map.clear();
        }
        String key = ip == null || ip.isBlank() ? "unknown" : ip;
        return map.computeIfAbsent(key, k -> newBucket(capacity, refill)).tryConsume(1);
    }

    private Bucket newBucket(long capacity, Duration refill) {
        return Bucket.builder()
                .addLimit(Bandwidth.builder().capacity(capacity).refillGreedy(capacity, refill).build())
                .build();
    }
}
