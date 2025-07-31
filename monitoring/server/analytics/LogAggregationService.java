package com.tiptech.tipqaweb.analytics;

import com.tiptech.tipqaweb.logging.StructuredLogger;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.Timer;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.stream.Collectors;

/**
 * Log aggregation and search service for the TIP monitoring system.
 * Provides log indexing, searching, and analysis capabilities for
 * centralized log management and troubleshooting.
 */
@Service
public class LogAggregationService {

    private final StructuredLogger structuredLogger;
    private final MeterRegistry meterRegistry;
    
    // Metrics
    private final Counter logsProcessed;
    private final Counter searchQueries;
    private final Timer searchLatency;
    private final Timer aggregationLatency;
    
    // Log storage and indexing
    private final ConcurrentMap<String, List<LogEntry>> logsByCategory;
    private final ConcurrentMap<String, List<LogEntry>> logsByUser;
    private final ConcurrentMap<String, List<LogEntry>> logsByModule;
    private final List<LogEntry> recentLogs;
    
    // Search indexes
    private final ConcurrentMap<String, Set<String>> keywordIndex;
    private final ConcurrentMap<String, Set<String>> errorIndex;
    
    // Configuration
    private final int maxRecentLogs = 10000;
    private final int maxLogsPerIndex = 5000;

    public LogAggregationService(StructuredLogger structuredLogger, MeterRegistry meterRegistry) {
        this.structuredLogger = structuredLogger;
        this.meterRegistry = meterRegistry;
        
        this.logsByCategory = new ConcurrentHashMap<>();
        this.logsByUser = new ConcurrentHashMap<>();
        this.logsByModule = new ConcurrentHashMap<>();
        this.recentLogs = Collections.synchronizedList(new ArrayList<>());
        this.keywordIndex = new ConcurrentHashMap<>();
        this.errorIndex = new ConcurrentHashMap<>();
        
        // Initialize metrics
        this.logsProcessed = Counter.builder("tip.logs.processed")
            .description("Number of log entries processed")
            .register(meterRegistry);
            
        this.searchQueries = Counter.builder("tip.logs.searches")
            .description("Number of log search queries executed")
            .register(meterRegistry);
            
        this.searchLatency = Timer.builder("tip.logs.search.latency")
            .description("Log search query execution time")
            .register(meterRegistry);
            
        this.aggregationLatency = Timer.builder("tip.logs.aggregation.latency")
            .description("Log aggregation processing time")
            .register(meterRegistry);
    }

    /**
     * Processes and indexes a log entry
     */
    public void processLogEntry(String level, String eventType, String message, 
                               String userId, String moduleCode, String category,
                               Map<String, Object> context, LocalDateTime timestamp) {
        
        Timer.Sample sample = Timer.start(meterRegistry);
        
        try {
            LogEntry logEntry = new LogEntry(
                generateLogId(),
                level,
                eventType,
                message,
                userId,
                moduleCode,
                category,
                context,
                timestamp
            );
            
            // Add to recent logs
            addToRecentLogs(logEntry);
            
            // Index by category
            indexLogEntry(logsByCategory, category != null ? category : "UNKNOWN", logEntry);
            
            // Index by user
            if (userId != null) {
                indexLogEntry(logsByUser, userId, logEntry);
            }
            
            // Index by module
            if (moduleCode != null) {
                indexLogEntry(logsByModule, moduleCode, logEntry);
            }
            
            // Build keyword index
            buildKeywordIndex(logEntry);
            
            // Build error index if it's an error
            if ("ERROR".equals(level) || "WARN".equals(level)) {
                buildErrorIndex(logEntry);
            }
            
            // Update metrics
            logsProcessed.increment(io.micrometer.core.instrument.Tags.of(
                "level", level,
                "category", category != null ? category : "unknown"
            ));
            
        } finally {
            sample.stop(aggregationLatency);
        }
    }

    /**
     * Searches logs based on criteria
     */
    public LogSearchResult searchLogs(LogSearchCriteria criteria) {
        Timer.Sample sample = Timer.start(meterRegistry);
        
        try {
            searchQueries.increment();
            
            List<LogEntry> results = new ArrayList<>();
            
            // Start with all logs or filter by primary criteria
            List<LogEntry> candidateLogs = getCandidateLogs(criteria);
            
            // Apply filters
            results = candidateLogs.stream()
                .filter(log -> matchesCriteria(log, criteria))
                .sorted((a, b) -> b.getTimestamp().compareTo(a.getTimestamp())) // Most recent first
                .limit(criteria.getMaxResults())
                .collect(Collectors.toList());
            
            // Calculate aggregations if requested
            Map<String, Object> aggregations = new HashMap<>();
            if (criteria.isIncludeAggregations()) {
                aggregations = calculateAggregations(results);
            }
            
            return new LogSearchResult(
                results,
                results.size(),
                candidateLogs.size(),
                aggregations,
                criteria
            );
            
        } finally {
            sample.stop(searchLatency);
        }
    }

    /**
     * Gets log statistics for a time period
     */
    public LogStatistics getLogStatistics(LocalDateTime startTime, LocalDateTime endTime) {
        List<LogEntry> logs = recentLogs.stream()
            .filter(log -> log.getTimestamp().isAfter(startTime) && log.getTimestamp().isBefore(endTime))
            .collect(Collectors.toList());
        
        Map<String, Long> levelCounts = logs.stream()
            .collect(Collectors.groupingBy(LogEntry::getLevel, Collectors.counting()));
        
        Map<String, Long> categoryCounts = logs.stream()
            .collect(Collectors.groupingBy(
                log -> log.getCategory() != null ? log.getCategory() : "UNKNOWN", 
                Collectors.counting()
            ));
        
        Map<String, Long> moduleCounts = logs.stream()
            .filter(log -> log.getModuleCode() != null)
            .collect(Collectors.groupingBy(LogEntry::getModuleCode, Collectors.counting()));
        
        Map<String, Long> userCounts = logs.stream()
            .filter(log -> log.getUserId() != null)
            .collect(Collectors.groupingBy(LogEntry::getUserId, Collectors.counting()));
        
        return new LogStatistics(
            logs.size(),
            levelCounts,
            categoryCounts,
            moduleCounts,
            userCounts,
            startTime,
            endTime
        );
    }

    /**
     * Gets recent error logs for alerting
     */
    public List<LogEntry> getRecentErrors(int minutes) {
        LocalDateTime cutoff = LocalDateTime.now().minus(minutes, ChronoUnit.MINUTES);
        
        return recentLogs.stream()
            .filter(log -> log.getTimestamp().isAfter(cutoff))
            .filter(log -> "ERROR".equals(log.getLevel()) || "WARN".equals(log.getLevel()))
            .sorted((a, b) -> b.getTimestamp().compareTo(a.getTimestamp()))
            .limit(100)
            .collect(Collectors.toList());
    }

    /**
     * Gets top error patterns for analysis
     */
    public List<ErrorPattern> getErrorPatterns(int hours) {
        LocalDateTime cutoff = LocalDateTime.now().minus(hours, ChronoUnit.HOURS);
        
        Map<String, List<LogEntry>> errorGroups = recentLogs.stream()
            .filter(log -> log.getTimestamp().isAfter(cutoff))
            .filter(log -> "ERROR".equals(log.getLevel()))
            .collect(Collectors.groupingBy(
                log -> extractErrorPattern(log.getMessage())
            ));
        
        return errorGroups.entrySet().stream()
            .map(entry -> new ErrorPattern(
                entry.getKey(),
                entry.getValue().size(),
                entry.getValue().get(0).getTimestamp(),
                entry.getValue().get(entry.getValue().size() - 1).getTimestamp()
            ))
            .sorted((a, b) -> Integer.compare(b.getCount(), a.getCount()))
            .limit(20)
            .collect(Collectors.toList());
    }

    /**
     * Exports logs for external analysis
     */
    public String exportLogs(LogSearchCriteria criteria, String format) {
        LogSearchResult results = searchLogs(criteria);
        
        switch (format.toLowerCase()) {
            case "json":
                return exportToJson(results.getLogs());
            case "csv":
                return exportToCsv(results.getLogs());
            case "text":
                return exportToText(results.getLogs());
            default:
                throw new IllegalArgumentException("Unsupported export format: " + format);
        }
    }

    /**
     * Adds a log entry to recent logs with size management
     */
    private void addToRecentLogs(LogEntry logEntry) {
        synchronized (recentLogs) {
            recentLogs.add(logEntry);
            
            // Remove old entries if we exceed the limit
            if (recentLogs.size() > maxRecentLogs) {
                recentLogs.subList(0, recentLogs.size() - maxRecentLogs).clear();
            }
        }
    }

    /**
     * Indexes a log entry in a specific index
     */
    private void indexLogEntry(ConcurrentMap<String, List<LogEntry>> index, String key, LogEntry logEntry) {
        index.computeIfAbsent(key, k -> Collections.synchronizedList(new ArrayList<>()))
             .add(logEntry);
        
        // Limit index size
        List<LogEntry> entries = index.get(key);
        if (entries.size() > maxLogsPerIndex) {
            synchronized (entries) {
                if (entries.size() > maxLogsPerIndex) {
                    entries.subList(0, entries.size() - maxLogsPerIndex).clear();
                }
            }
        }
    }

    /**
     * Builds keyword index for text search
     */
    private void buildKeywordIndex(LogEntry logEntry) {
        String text = (logEntry.getMessage() + " " + logEntry.getEventType()).toLowerCase();
        String[] words = text.split("\\W+");
        
        for (String word : words) {
            if (word.length() > 2) { // Skip very short words
                keywordIndex.computeIfAbsent(word, k -> ConcurrentHashMap.newKeySet())
                           .add(logEntry.getLogId());
            }
        }
    }

    /**
     * Builds error index for error pattern analysis
     */
    private void buildErrorIndex(LogEntry logEntry) {
        String pattern = extractErrorPattern(logEntry.getMessage());
        errorIndex.computeIfAbsent(pattern, k -> ConcurrentHashMap.newKeySet())
                 .add(logEntry.getLogId());
    }

    /**
     * Gets candidate logs based on primary search criteria
     */
    private List<LogEntry> getCandidateLogs(LogSearchCriteria criteria) {
        // Use the most selective index available
        if (criteria.getUserId() != null) {
            return logsByUser.getOrDefault(criteria.getUserId(), new ArrayList<>());
        } else if (criteria.getModuleCode() != null) {
            return logsByModule.getOrDefault(criteria.getModuleCode(), new ArrayList<>());
        } else if (criteria.getCategory() != null) {
            return logsByCategory.getOrDefault(criteria.getCategory(), new ArrayList<>());
        } else {
            return new ArrayList<>(recentLogs);
        }
    }

    /**
     * Checks if a log entry matches the search criteria
     */
    private boolean matchesCriteria(LogEntry log, LogSearchCriteria criteria) {
        // Time range filter
        if (criteria.getStartTime() != null && log.getTimestamp().isBefore(criteria.getStartTime())) {
            return false;
        }
        if (criteria.getEndTime() != null && log.getTimestamp().isAfter(criteria.getEndTime())) {
            return false;
        }
        
        // Level filter
        if (criteria.getLevel() != null && !criteria.getLevel().equals(log.getLevel())) {
            return false;
        }
        
        // Text search
        if (criteria.getSearchText() != null) {
            String searchText = criteria.getSearchText().toLowerCase();
            String logText = (log.getMessage() + " " + log.getEventType()).toLowerCase();
            if (!logText.contains(searchText)) {
                return false;
            }
        }
        
        // Event type filter
        if (criteria.getEventType() != null && !criteria.getEventType().equals(log.getEventType())) {
            return false;
        }
        
        return true;
    }

    /**
     * Calculates aggregations for search results
     */
    private Map<String, Object> calculateAggregations(List<LogEntry> logs) {
        Map<String, Object> aggregations = new HashMap<>();
        
        // Level distribution
        Map<String, Long> levelCounts = logs.stream()
            .collect(Collectors.groupingBy(LogEntry::getLevel, Collectors.counting()));
        aggregations.put("levelCounts", levelCounts);
        
        // Time distribution (hourly buckets)
        Map<String, Long> timeCounts = logs.stream()
            .collect(Collectors.groupingBy(
                log -> log.getTimestamp().truncatedTo(ChronoUnit.HOURS).toString(),
                Collectors.counting()
            ));
        aggregations.put("timeCounts", timeCounts);
        
        // Module distribution
        Map<String, Long> moduleCounts = logs.stream()
            .filter(log -> log.getModuleCode() != null)
            .collect(Collectors.groupingBy(LogEntry::getModuleCode, Collectors.counting()));
        aggregations.put("moduleCounts", moduleCounts);
        
        return aggregations;
    }

    /**
     * Extracts error pattern from error message
     */
    private String extractErrorPattern(String message) {
        if (message == null) return "UNKNOWN";
        
        // Remove specific IDs, numbers, and paths to create patterns
        return message.replaceAll("\\d+", "X")
                     .replaceAll("/[^/\\s]+/", "/path/")
                     .replaceAll("\\b[A-Z0-9]{8,}\\b", "ID");
    }

    /**
     * Exports logs to JSON format
     */
    private String exportToJson(List<LogEntry> logs) {
        // Simplified JSON export - would use Jackson in real implementation
        StringBuilder json = new StringBuilder("[");
        for (int i = 0; i < logs.size(); i++) {
            LogEntry log = logs.get(i);
            if (i > 0) json.append(",");
            json.append("{")
                .append("\"logId\":\"").append(log.getLogId()).append("\",")
                .append("\"level\":\"").append(log.getLevel()).append("\",")
                .append("\"eventType\":\"").append(log.getEventType()).append("\",")
                .append("\"message\":\"").append(escapeJson(log.getMessage())).append("\",")
                .append("\"timestamp\":\"").append(log.getTimestamp()).append("\"")
                .append("}");
        }
        json.append("]");
        return json.toString();
    }

    /**
     * Exports logs to CSV format
     */
    private String exportToCsv(List<LogEntry> logs) {
        StringBuilder csv = new StringBuilder();
        csv.append("Timestamp,Level,EventType,Message,UserId,ModuleCode,Category\n");
        
        for (LogEntry log : logs) {
            csv.append(log.getTimestamp()).append(",")
               .append(log.getLevel()).append(",")
               .append(log.getEventType()).append(",")
               .append("\"").append(escapeCsv(log.getMessage())).append("\",")
               .append(log.getUserId() != null ? log.getUserId() : "").append(",")
               .append(log.getModuleCode() != null ? log.getModuleCode() : "").append(",")
               .append(log.getCategory() != null ? log.getCategory() : "").append("\n");
        }
        
        return csv.toString();
    }

    /**
     * Exports logs to plain text format
     */
    private String exportToText(List<LogEntry> logs) {
        StringBuilder text = new StringBuilder();
        
        for (LogEntry log : logs) {
            text.append(log.getTimestamp()).append(" [").append(log.getLevel()).append("] ")
                .append(log.getEventType()).append(": ").append(log.getMessage()).append("\n");
        }
        
        return text.toString();
    }

    /**
     * Generates a unique log ID
     */
    private String generateLogId() {
        return "log_" + System.currentTimeMillis() + "_" + 
               UUID.randomUUID().toString().substring(0, 8);
    }

    /**
     * Escapes JSON special characters
     */
    private String escapeJson(String value) {
        if (value == null) return "";
        return value.replace("\\", "\\\\")
                   .replace("\"", "\\\"")
                   .replace("\n", "\\n")
                   .replace("\r", "\\r")
                   .replace("\t", "\\t");
    }

    /**
     * Escapes CSV special characters
     */
    private String escapeCsv(String value) {
        if (value == null) return "";
        return value.replace("\"", "\"\"");
    }

    // Data classes for search and statistics
    public static class LogEntry {
        private final String logId;
        private final String level;
        private final String eventType;
        private final String message;
        private final String userId;
        private final String moduleCode;
        private final String category;
        private final Map<String, Object> context;
        private final LocalDateTime timestamp;

        public LogEntry(String logId, String level, String eventType, String message, 
                       String userId, String moduleCode, String category, 
                       Map<String, Object> context, LocalDateTime timestamp) {
            this.logId = logId;
            this.level = level;
            this.eventType = eventType;
            this.message = message;
            this.userId = userId;
            this.moduleCode = moduleCode;
            this.category = category;
            this.context = context;
            this.timestamp = timestamp;
        }

        // Getters
        public String getLogId() { return logId; }
        public String getLevel() { return level; }
        public String getEventType() { return eventType; }
        public String getMessage() { return message; }
        public String getUserId() { return userId; }
        public String getModuleCode() { return moduleCode; }
        public String getCategory() { return category; }
        public Map<String, Object> getContext() { return context; }
        public LocalDateTime getTimestamp() { return timestamp; }
    }

    public static class LogSearchCriteria {
        private String searchText;
        private String level;
        private String eventType;
        private String userId;
        private String moduleCode;
        private String category;
        private LocalDateTime startTime;
        private LocalDateTime endTime;
        private int maxResults = 1000;
        private boolean includeAggregations = false;

        // Getters and setters
        public String getSearchText() { return searchText; }
        public void setSearchText(String searchText) { this.searchText = searchText; }
        
        public String getLevel() { return level; }
        public void setLevel(String level) { this.level = level; }
        
        public String getEventType() { return eventType; }
        public void setEventType(String eventType) { this.eventType = eventType; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        
        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }
        
        public LocalDateTime getStartTime() { return startTime; }
        public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
        
        public LocalDateTime getEndTime() { return endTime; }
        public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
        
        public int getMaxResults() { return maxResults; }
        public void setMaxResults(int maxResults) { this.maxResults = maxResults; }
        
        public boolean isIncludeAggregations() { return includeAggregations; }
        public void setIncludeAggregations(boolean includeAggregations) { this.includeAggregations = includeAggregations; }
    }

    public static class LogSearchResult {
        private final List<LogEntry> logs;
        private final int totalFound;
        private final int totalCandidates;
        private final Map<String, Object> aggregations;
        private final LogSearchCriteria criteria;

        public LogSearchResult(List<LogEntry> logs, int totalFound, int totalCandidates, 
                              Map<String, Object> aggregations, LogSearchCriteria criteria) {
            this.logs = logs;
            this.totalFound = totalFound;
            this.totalCandidates = totalCandidates;
            this.aggregations = aggregations;
            this.criteria = criteria;
        }

        public List<LogEntry> getLogs() { return logs; }
        public int getTotalFound() { return totalFound; }
        public int getTotalCandidates() { return totalCandidates; }
        public Map<String, Object> getAggregations() { return aggregations; }
        public LogSearchCriteria getCriteria() { return criteria; }
    }

    public static class LogStatistics {
        private final long totalLogs;
        private final Map<String, Long> levelCounts;
        private final Map<String, Long> categoryCounts;
        private final Map<String, Long> moduleCounts;
        private final Map<String, Long> userCounts;
        private final LocalDateTime startTime;
        private final LocalDateTime endTime;

        public LogStatistics(long totalLogs, Map<String, Long> levelCounts, 
                           Map<String, Long> categoryCounts, Map<String, Long> moduleCounts,
                           Map<String, Long> userCounts, LocalDateTime startTime, LocalDateTime endTime) {
            this.totalLogs = totalLogs;
            this.levelCounts = levelCounts;
            this.categoryCounts = categoryCounts;
            this.moduleCounts = moduleCounts;
            this.userCounts = userCounts;
            this.startTime = startTime;
            this.endTime = endTime;
        }

        public long getTotalLogs() { return totalLogs; }
        public Map<String, Long> getLevelCounts() { return levelCounts; }
        public Map<String, Long> getCategoryCounts() { return categoryCounts; }
        public Map<String, Long> getModuleCounts() { return moduleCounts; }
        public Map<String, Long> getUserCounts() { return userCounts; }
        public LocalDateTime getStartTime() { return startTime; }
        public LocalDateTime getEndTime() { return endTime; }
    }

    public static class ErrorPattern {
        private final String pattern;
        private final int count;
        private final LocalDateTime firstOccurrence;
        private final LocalDateTime lastOccurrence;

        public ErrorPattern(String pattern, int count, LocalDateTime firstOccurrence, LocalDateTime lastOccurrence) {
            this.pattern = pattern;
            this.count = count;
            this.firstOccurrence = firstOccurrence;
            this.lastOccurrence = lastOccurrence;
        }

        public String getPattern() { return pattern; }
        public int getCount() { return count; }
        public LocalDateTime getFirstOccurrence() { return firstOccurrence; }
        public LocalDateTime getLastOccurrence() { return lastOccurrence; }
    }
}