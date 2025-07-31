package com.tiptech.tipqaweb.alerting;

import java.time.LocalDateTime;
import java.time.Duration;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Represents an alert in the TIP monitoring system.
 * Contains all relevant information about system events that require attention.
 */
public class Alert {
    
    private final String id;
    private final AlertService.AlertType type;
    private final String title;
    private final String description;
    private final AlertService.AlertSeverity severity;
    private final LocalDateTime createdAt;
    private final Map<String, Object> context;
    
    private LocalDateTime resolvedAt;
    private String resolution;
    private String resolvedBy;
    private boolean resolved;
    private final AtomicInteger occurrenceCount;
    private LocalDateTime lastOccurrence;
    
    public Alert(String id, AlertService.AlertType type, String title, String description, 
                AlertService.AlertSeverity severity, LocalDateTime createdAt, Map<String, Object> context) {
        this.id = id;
        this.type = type;
        this.title = title;
        this.description = description;
        this.severity = severity;
        this.createdAt = createdAt;
        this.context = context;
        this.resolved = false;
        this.occurrenceCount = new AtomicInteger(1);
        this.lastOccurrence = createdAt;
    }
    
    /**
     * Marks the alert as resolved
     */
    public void resolve(String resolution, String resolvedBy) {
        this.resolved = true;
        this.resolvedAt = LocalDateTime.now();
        this.resolution = resolution;
        this.resolvedBy = resolvedBy;
    }
    
    /**
     * Increments the occurrence count for this alert
     */
    public void incrementOccurrenceCount() {
        this.occurrenceCount.incrementAndGet();
        this.lastOccurrence = LocalDateTime.now();
    }
    
    /**
     * Gets the duration this alert has been active
     */
    public long getDurationMs() {
        LocalDateTime endTime = resolved ? resolvedAt : LocalDateTime.now();
        return Duration.between(createdAt, endTime).toMillis();
    }
    
    // Getters
    public String getId() { return id; }
    public AlertService.AlertType getType() { return type; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public AlertService.AlertSeverity getSeverity() { return severity; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public Map<String, Object> getContext() { return context; }
    public LocalDateTime getResolvedAt() { return resolvedAt; }
    public String getResolution() { return resolution; }
    public String getResolvedBy() { return resolvedBy; }
    public boolean isResolved() { return resolved; }
    public int getOccurrenceCount() { return occurrenceCount.get(); }
    public LocalDateTime getLastOccurrence() { return lastOccurrence; }
}