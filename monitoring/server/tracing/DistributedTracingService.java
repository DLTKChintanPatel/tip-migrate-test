package com.tiptech.tipqaweb.tracing;

import com.tiptech.tipqaweb.logging.StructuredLogger;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Timer;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;

/**
 * Distributed tracing service for the TIP application.
 * Tracks requests across WebSocket connections, record lock operations,
 * and Redis pub/sub messaging for end-to-end observability.
 */
@Service
public class DistributedTracingService {

    private final StructuredLogger structuredLogger;
    private final MeterRegistry meterRegistry;
    private final Timer traceProcessingTime;
    
    // Active traces
    private final ConcurrentMap<String, TraceContext> activeTraces;
    private final ConcurrentMap<String, List<TraceSpan>> traceSpans;
    
    // Trace configuration
    private final long maxTraceRetentionMs = 3600000; // 1 hour
    private final int maxSpansPerTrace = 100;

    public DistributedTracingService(StructuredLogger structuredLogger, MeterRegistry meterRegistry) {
        this.structuredLogger = structuredLogger;
        this.meterRegistry = meterRegistry;
        this.activeTraces = new ConcurrentHashMap<>();
        this.traceSpans = new ConcurrentHashMap<>();
        
        this.traceProcessingTime = Timer.builder("tip.tracing.processing.time")
            .description("Time to process trace spans")
            .register(meterRegistry);
    }

    /**
     * Starts a new distributed trace
     */
    public TraceContext startTrace(String traceId, String operationType, String userId, 
                                 String sessionId, Map<String, Object> context) {
        
        if (traceId == null) {
            traceId = generateTraceId();
        }
        
        TraceContext traceContext = new TraceContext(
            traceId, operationType, userId, sessionId, 
            LocalDateTime.now(), context
        );
        
        activeTraces.put(traceId, traceContext);
        traceSpans.put(traceId, new ArrayList<>());
        
        // Log trace start
        Map<String, Object> logData = new HashMap<>();
        logData.put("traceId", traceId);
        logData.put("operationType", operationType);
        logData.put("userId", userId);
        logData.put("sessionId", sessionId);
        
        structuredLogger.info("TRACE_STARTED", 
            String.format("Distributed trace started: %s for operation %s", traceId, operationType), 
            logData);
        
        return traceContext;
    }

    /**
     * Starts a new span within a trace
     */
    public TraceSpan startSpan(String traceId, String spanName, String operationType, 
                              Map<String, Object> spanContext) {
        
        TraceContext trace = activeTraces.get(traceId);
        if (trace == null) {
            // Create a new trace if one doesn't exist
            trace = startTrace(traceId, operationType, null, null, new HashMap<>());
        }
        
        String spanId = generateSpanId();
        TraceSpan span = new TraceSpan(
            spanId, traceId, spanName, operationType,
            System.currentTimeMillis(), spanContext
        );
        
        List<TraceSpan> spans = traceSpans.get(traceId);
        if (spans != null && spans.size() < maxSpansPerTrace) {
            spans.add(span);
        }
        
        return span;
    }

    /**
     * Finishes a span and records its duration
     */
    public void finishSpan(TraceSpan span, boolean success, String errorMessage, 
                          Map<String, Object> resultContext) {
        
        Timer.Sample sample = Timer.start(meterRegistry);
        
        try {
            long endTime = System.currentTimeMillis();
            long duration = endTime - span.getStartTime();
            
            span.finish(endTime, duration, success, errorMessage, resultContext);
            
            // Log span completion
            Map<String, Object> logData = new HashMap<>();
            logData.put("traceId", span.getTraceId());
            logData.put("spanId", span.getSpanId());
            logData.put("spanName", span.getSpanName());
            logData.put("duration", duration);
            logData.put("success", success);
            
            if (!success && errorMessage != null) {
                logData.put("error", errorMessage);
            }
            
            structuredLogger.info("SPAN_COMPLETED", 
                String.format("Span %s completed in %dms", span.getSpanName(), duration), 
                logData);
                
        } finally {
            sample.stop(traceProcessingTime);
        }
    }

    /**
     * Finishes a trace and all its spans
     */
    public void finishTrace(String traceId, boolean success, String summary) {
        TraceContext trace = activeTraces.get(traceId);
        if (trace == null) {
            return;
        }
        
        long endTime = System.currentTimeMillis();
        long totalDuration = Duration.between(trace.getStartTime(), LocalDateTime.now()).toMillis();
        
        trace.finish(endTime, totalDuration, success, summary);
        
        // Log trace completion
        List<TraceSpan> spans = traceSpans.get(traceId);
        int spanCount = spans != null ? spans.size() : 0;
        
        Map<String, Object> logData = new HashMap<>();
        logData.put("traceId", traceId);
        logData.put("totalDuration", totalDuration);
        logData.put("spanCount", spanCount);
        logData.put("success", success);
        logData.put("operationType", trace.getOperationType());
        
        structuredLogger.info("TRACE_COMPLETED", 
            String.format("Trace %s completed in %dms with %d spans", 
                         traceId, totalDuration, spanCount), 
            logData);
    }

    /**
     * Records a WebSocket message span
     */
    public TraceSpan recordWebSocketMessage(String traceId, String messageType, 
                                          String direction, String destination) {
        
        Map<String, Object> spanContext = new HashMap<>();
        spanContext.put("messageType", messageType);
        spanContext.put("direction", direction);
        spanContext.put("destination", destination);
        
        return startSpan(traceId, "websocket_message", "messaging", spanContext);
    }

    /**
     * Records a lock operation span
     */
    public TraceSpan recordLockOperation(String traceId, String operation, 
                                       String moduleCode, String recordSN) {
        
        Map<String, Object> spanContext = new HashMap<>();
        spanContext.put("operation", operation);
        spanContext.put("moduleCode", moduleCode);
        spanContext.put("recordSN", recordSN);
        
        return startSpan(traceId, "lock_operation", "locking", spanContext);
    }

    /**
     * Records a Redis pub/sub span
     */
    public TraceSpan recordRedisOperation(String traceId, String operation, 
                                        String channel, String messageType) {
        
        Map<String, Object> spanContext = new HashMap<>();
        spanContext.put("operation", operation);
        spanContext.put("channel", channel);
        spanContext.put("messageType", messageType);
        
        return startSpan(traceId, "redis_pubsub", "messaging", spanContext);
    }

    /**
     * Records a database operation span
     */
    public TraceSpan recordDatabaseOperation(String traceId, String operation, 
                                           String table, String query) {
        
        Map<String, Object> spanContext = new HashMap<>();
        spanContext.put("operation", operation);
        spanContext.put("table", table);
        spanContext.put("query", sanitizeQuery(query));
        
        return startSpan(traceId, "database_operation", "database", spanContext);
    }

    /**
     * Gets a complete trace with all its spans
     */
    public TraceDetail getTraceDetail(String traceId) {
        TraceContext trace = activeTraces.get(traceId);
        List<TraceSpan> spans = traceSpans.get(traceId);
        
        if (trace == null) {
            return null;
        }
        
        return new TraceDetail(trace, spans != null ? spans : new ArrayList<>());
    }

    /**
     * Gets all active traces
     */
    public List<TraceContext> getActiveTraces() {
        return new ArrayList<>(activeTraces.values());
    }

    /**
     * Gets traces by operation type
     */
    public List<TraceContext> getTracesByOperation(String operationType) {
        return activeTraces.values().stream()
            .filter(trace -> operationType.equals(trace.getOperationType()))
            .collect(java.util.stream.Collectors.toList());
    }

    /**
     * Gets performance statistics for traces
     */
    public TraceStatistics getTraceStatistics() {
        List<TraceContext> allTraces = new ArrayList<>(activeTraces.values());
        
        if (allTraces.isEmpty()) {
            return new TraceStatistics(0, 0, 0, 0, 0);
        }
        
        long totalTraces = allTraces.size();
        long successfulTraces = allTraces.stream()
            .mapToLong(trace -> trace.isSuccess() ? 1 : 0)
            .sum();
        
        double avgDuration = allTraces.stream()
            .filter(TraceContext::isFinished)
            .mapToLong(TraceContext::getDuration)
            .average()
            .orElse(0.0);
        
        long maxDuration = allTraces.stream()
            .filter(TraceContext::isFinished)
            .mapToLong(TraceContext::getDuration)
            .max()
            .orElse(0);
        
        long minDuration = allTraces.stream()
            .filter(TraceContext::isFinished)
            .mapToLong(TraceContext::getDuration)
            .min()
            .orElse(0);
        
        return new TraceStatistics(totalTraces, successfulTraces, 
                                 (long) avgDuration, maxDuration, minDuration);
    }

    /**
     * Cleans up old finished traces
     */
    public void cleanupOldTraces() {
        long cutoffTime = System.currentTimeMillis() - maxTraceRetentionMs;
        
        activeTraces.entrySet().removeIf(entry -> {
            TraceContext trace = entry.getValue();
            return trace.isFinished() && trace.getEndTime() < cutoffTime;
        });
        
        traceSpans.keySet().removeIf(traceId -> !activeTraces.containsKey(traceId));
    }

    /**
     * Generates a unique trace ID
     */
    private String generateTraceId() {
        return "trace_" + System.currentTimeMillis() + "_" + 
               UUID.randomUUID().toString().substring(0, 8);
    }

    /**
     * Generates a unique span ID
     */
    private String generateSpanId() {
        return "span_" + System.currentTimeMillis() + "_" + 
               UUID.randomUUID().toString().substring(0, 8);
    }

    /**
     * Sanitizes SQL queries for logging (removes sensitive data)
     */
    private String sanitizeQuery(String query) {
        if (query == null) return null;
        
        // Remove potential sensitive data from queries
        String sanitized = query.replaceAll("'[^']*'", "'***'");
        
        // Truncate very long queries
        if (sanitized.length() > 200) {
            sanitized = sanitized.substring(0, 197) + "...";
        }
        
        return sanitized;
    }

    /**
     * Data class for complete trace details
     */
    public static class TraceDetail {
        private final TraceContext trace;
        private final List<TraceSpan> spans;

        public TraceDetail(TraceContext trace, List<TraceSpan> spans) {
            this.trace = trace;
            this.spans = spans;
        }

        public TraceContext getTrace() { return trace; }
        public List<TraceSpan> getSpans() { return spans; }
    }

    /**
     * Data class for trace statistics
     */
    public static class TraceStatistics {
        private final long totalTraces;
        private final long successfulTraces;
        private final long averageDuration;
        private final long maxDuration;
        private final long minDuration;

        public TraceStatistics(long totalTraces, long successfulTraces, 
                             long averageDuration, long maxDuration, long minDuration) {
            this.totalTraces = totalTraces;
            this.successfulTraces = successfulTraces;
            this.averageDuration = averageDuration;
            this.maxDuration = maxDuration;
            this.minDuration = minDuration;
        }

        public long getTotalTraces() { return totalTraces; }
        public long getSuccessfulTraces() { return successfulTraces; }
        public long getAverageDuration() { return averageDuration; }
        public long getMaxDuration() { return maxDuration; }
        public long getMinDuration() { return minDuration; }
        public double getSuccessRate() { 
            return totalTraces > 0 ? (double) successfulTraces / totalTraces : 0.0; 
        }
    }
}