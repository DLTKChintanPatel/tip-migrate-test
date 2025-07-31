package com.tiptech.tipqaservices.service;

import java.util.List;
import java.util.Map;

public interface SyncMonitoringService {
    
    /**
     * Record sync event for monitoring
     */
    void recordSyncEvent(String eventType, String recordId, String recordType, String userId, 
                        Map<String, Object> metadata);
    
    /**
     * Get sync performance metrics
     */
    SyncPerformanceMetrics getPerformanceMetrics();
    
    /**
     * Get connection health status
     */
    List<ConnectionHealthStatus> getConnectionHealthStatus();
    
    /**
     * Get message throughput statistics
     */
    MessageThroughputStats getMessageThroughputStats();
    
    /**
     * Get error rate statistics
     */
    ErrorRateStats getErrorRateStats();
    
    /**
     * Get latency statistics
     */
    LatencyStats getLatencyStats();
    
    /**
     * Get system resource usage
     */
    SystemResourceUsage getSystemResourceUsage();
    
    /**
     * Generate sync activity report
     */
    SyncActivityReport generateActivityReport(String startDate, String endDate);
    
    /**
     * Get real-time dashboard data
     */
    Map<String, Object> getDashboardData();
    
    /**
     * Set up alerts and notifications
     */
    void configureAlert(String alertType, String condition, String notificationTarget);
    
    /**
     * Get active alerts
     */
    List<SyncAlert> getActiveAlerts();
    
    /**
     * Clear alert
     */
    void clearAlert(String alertId);
    
    /**
     * Log debug information
     */
    void logDebugInfo(String component, String message, Map<String, Object> context);
    
    /**
     * Get debug logs
     */
    List<DebugLogEntry> getDebugLogs(String component, int maxEntries);
    
    /**
     * Start performance profiling
     */
    String startProfiling(String profileName);
    
    /**
     * Stop performance profiling and get results
     */
    ProfilingResult stopProfiling(String profileId);
    
    /**
     * Get connection trace for debugging
     */
    ConnectionTrace getConnectionTrace(String connectionId);
    
    /**
     * Get message trace for debugging
     */
    MessageTrace getMessageTrace(String messageId);
    
    /**
     * Export monitoring data
     */
    String exportMonitoringData(String format, String startDate, String endDate);
    
    /**
     * Clean up old monitoring data
     */
    void cleanupOldData(int retentionDays);
    
    // Data classes
    public static class SyncPerformanceMetrics {
        private double messagesPerSecond;
        private double averageLatency;
        private double connectionUptime;
        private double errorRate;
        private int activeConnections;
        private long totalMessagesSent;
        private long totalMessagesReceived;
        
        // Getters and Setters
        public double getMessagesPerSecond() { return messagesPerSecond; }
        public void setMessagesPerSecond(double messagesPerSecond) { this.messagesPerSecond = messagesPerSecond; }
        
        public double getAverageLatency() { return averageLatency; }
        public void setAverageLatency(double averageLatency) { this.averageLatency = averageLatency; }
        
        public double getConnectionUptime() { return connectionUptime; }
        public void setConnectionUptime(double connectionUptime) { this.connectionUptime = connectionUptime; }
        
        public double getErrorRate() { return errorRate; }
        public void setErrorRate(double errorRate) { this.errorRate = errorRate; }
        
        public int getActiveConnections() { return activeConnections; }
        public void setActiveConnections(int activeConnections) { this.activeConnections = activeConnections; }
        
        public long getTotalMessagesSent() { return totalMessagesSent; }
        public void setTotalMessagesSent(long totalMessagesSent) { this.totalMessagesSent = totalMessagesSent; }
        
        public long getTotalMessagesReceived() { return totalMessagesReceived; }
        public void setTotalMessagesReceived(long totalMessagesReceived) { this.totalMessagesReceived = totalMessagesReceived; }
    }
    
    public static class ConnectionHealthStatus {
        private String connectionId;
        private String userId;
        private String status;
        private double latency;
        private long lastHeartbeat;
        private int messagesSent;
        private int messagesReceived;
        private int errors;
        
        // Getters and Setters
        public String getConnectionId() { return connectionId; }
        public void setConnectionId(String connectionId) { this.connectionId = connectionId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        
        public double getLatency() { return latency; }
        public void setLatency(double latency) { this.latency = latency; }
        
        public long getLastHeartbeat() { return lastHeartbeat; }
        public void setLastHeartbeat(long lastHeartbeat) { this.lastHeartbeat = lastHeartbeat; }
        
        public int getMessagesSent() { return messagesSent; }
        public void setMessagesSent(int messagesSent) { this.messagesSent = messagesSent; }
        
        public int getMessagesReceived() { return messagesReceived; }
        public void setMessagesReceived(int messagesReceived) { this.messagesReceived = messagesReceived; }
        
        public int getErrors() { return errors; }
        public void setErrors(int errors) { this.errors = errors; }
    }
    
    public static class MessageThroughputStats {
        private double currentThroughput;
        private double peakThroughput;
        private double averageThroughput;
        private Map<String, Double> throughputByType;
        private List<ThroughputDataPoint> historicalData;
        
        // Getters and Setters
        public double getCurrentThroughput() { return currentThroughput; }
        public void setCurrentThroughput(double currentThroughput) { this.currentThroughput = currentThroughput; }
        
        public double getPeakThroughput() { return peakThroughput; }
        public void setPeakThroughput(double peakThroughput) { this.peakThroughput = peakThroughput; }
        
        public double getAverageThroughput() { return averageThroughput; }
        public void setAverageThroughput(double averageThroughput) { this.averageThroughput = averageThroughput; }
        
        public Map<String, Double> getThroughputByType() { return throughputByType; }
        public void setThroughputByType(Map<String, Double> throughputByType) { this.throughputByType = throughputByType; }
        
        public List<ThroughputDataPoint> getHistoricalData() { return historicalData; }
        public void setHistoricalData(List<ThroughputDataPoint> historicalData) { this.historicalData = historicalData; }
    }
    
    public static class ThroughputDataPoint {
        private long timestamp;
        private double value;
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public double getValue() { return value; }
        public void setValue(double value) { this.value = value; }
    }
    
    public static class ErrorRateStats {
        private double currentErrorRate;
        private double peakErrorRate;
        private double averageErrorRate;
        private Map<String, Integer> errorsByType;
        private List<ErrorDataPoint> historicalData;
        
        // Getters and Setters
        public double getCurrentErrorRate() { return currentErrorRate; }
        public void setCurrentErrorRate(double currentErrorRate) { this.currentErrorRate = currentErrorRate; }
        
        public double getPeakErrorRate() { return peakErrorRate; }
        public void setPeakErrorRate(double peakErrorRate) { this.peakErrorRate = peakErrorRate; }
        
        public double getAverageErrorRate() { return averageErrorRate; }
        public void setAverageErrorRate(double averageErrorRate) { this.averageErrorRate = averageErrorRate; }
        
        public Map<String, Integer> getErrorsByType() { return errorsByType; }
        public void setErrorsByType(Map<String, Integer> errorsByType) { this.errorsByType = errorsByType; }
        
        public List<ErrorDataPoint> getHistoricalData() { return historicalData; }
        public void setHistoricalData(List<ErrorDataPoint> historicalData) { this.historicalData = historicalData; }
    }
    
    public static class ErrorDataPoint {
        private long timestamp;
        private double errorRate;
        private int errorCount;
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public double getErrorRate() { return errorRate; }
        public void setErrorRate(double errorRate) { this.errorRate = errorRate; }
        
        public int getErrorCount() { return errorCount; }
        public void setErrorCount(int errorCount) { this.errorCount = errorCount; }
    }
    
    public static class LatencyStats {
        private double currentLatency;
        private double minLatency;
        private double maxLatency;
        private double averageLatency;
        private double p95Latency;
        private double p99Latency;
        private List<LatencyDataPoint> historicalData;
        
        // Getters and Setters
        public double getCurrentLatency() { return currentLatency; }
        public void setCurrentLatency(double currentLatency) { this.currentLatency = currentLatency; }
        
        public double getMinLatency() { return minLatency; }
        public void setMinLatency(double minLatency) { this.minLatency = minLatency; }
        
        public double getMaxLatency() { return maxLatency; }
        public void setMaxLatency(double maxLatency) { this.maxLatency = maxLatency; }
        
        public double getAverageLatency() { return averageLatency; }
        public void setAverageLatency(double averageLatency) { this.averageLatency = averageLatency; }
        
        public double getP95Latency() { return p95Latency; }
        public void setP95Latency(double p95Latency) { this.p95Latency = p95Latency; }
        
        public double getP99Latency() { return p99Latency; }
        public void setP99Latency(double p99Latency) { this.p99Latency = p99Latency; }
        
        public List<LatencyDataPoint> getHistoricalData() { return historicalData; }
        public void setHistoricalData(List<LatencyDataPoint> historicalData) { this.historicalData = historicalData; }
    }
    
    public static class LatencyDataPoint {
        private long timestamp;
        private double latency;
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public double getLatency() { return latency; }
        public void setLatency(double latency) { this.latency = latency; }
    }
    
    public static class SystemResourceUsage {
        private double cpuUsage;
        private double memoryUsage;
        private double diskUsage;
        private double networkUsage;
        private int threadCount;
        private long heapMemory;
        private long nonHeapMemory;
        
        // Getters and Setters
        public double getCpuUsage() { return cpuUsage; }
        public void setCpuUsage(double cpuUsage) { this.cpuUsage = cpuUsage; }
        
        public double getMemoryUsage() { return memoryUsage; }
        public void setMemoryUsage(double memoryUsage) { this.memoryUsage = memoryUsage; }
        
        public double getDiskUsage() { return diskUsage; }
        public void setDiskUsage(double diskUsage) { this.diskUsage = diskUsage; }
        
        public double getNetworkUsage() { return networkUsage; }
        public void setNetworkUsage(double networkUsage) { this.networkUsage = networkUsage; }
        
        public int getThreadCount() { return threadCount; }
        public void setThreadCount(int threadCount) { this.threadCount = threadCount; }
        
        public long getHeapMemory() { return heapMemory; }
        public void setHeapMemory(long heapMemory) { this.heapMemory = heapMemory; }
        
        public long getNonHeapMemory() { return nonHeapMemory; }
        public void setNonHeapMemory(long nonHeapMemory) { this.nonHeapMemory = nonHeapMemory; }
    }
    
    public static class SyncActivityReport {
        private String reportId;
        private String startDate;
        private String endDate;
        private long totalEvents;
        private Map<String, Long> eventsByType;
        private Map<String, Long> eventsByUser;
        private Map<String, Long> eventsByRecord;
        private List<String> topActiveUsers;
        private List<String> topActiveRecords;
        
        // Getters and Setters
        public String getReportId() { return reportId; }
        public void setReportId(String reportId) { this.reportId = reportId; }
        
        public String getStartDate() { return startDate; }
        public void setStartDate(String startDate) { this.startDate = startDate; }
        
        public String getEndDate() { return endDate; }
        public void setEndDate(String endDate) { this.endDate = endDate; }
        
        public long getTotalEvents() { return totalEvents; }
        public void setTotalEvents(long totalEvents) { this.totalEvents = totalEvents; }
        
        public Map<String, Long> getEventsByType() { return eventsByType; }
        public void setEventsByType(Map<String, Long> eventsByType) { this.eventsByType = eventsByType; }
        
        public Map<String, Long> getEventsByUser() { return eventsByUser; }
        public void setEventsByUser(Map<String, Long> eventsByUser) { this.eventsByUser = eventsByUser; }
        
        public Map<String, Long> getEventsByRecord() { return eventsByRecord; }
        public void setEventsByRecord(Map<String, Long> eventsByRecord) { this.eventsByRecord = eventsByRecord; }
        
        public List<String> getTopActiveUsers() { return topActiveUsers; }
        public void setTopActiveUsers(List<String> topActiveUsers) { this.topActiveUsers = topActiveUsers; }
        
        public List<String> getTopActiveRecords() { return topActiveRecords; }
        public void setTopActiveRecords(List<String> topActiveRecords) { this.topActiveRecords = topActiveRecords; }
    }
    
    public static class SyncAlert {
        private String alertId;
        private String alertType;
        private String severity;
        private String message;
        private String condition;
        private long timestamp;
        private boolean acknowledged;
        private Map<String, Object> metadata;
        
        // Getters and Setters
        public String getAlertId() { return alertId; }
        public void setAlertId(String alertId) { this.alertId = alertId; }
        
        public String getAlertType() { return alertType; }
        public void setAlertType(String alertType) { this.alertType = alertType; }
        
        public String getSeverity() { return severity; }
        public void setSeverity(String severity) { this.severity = severity; }
        
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        
        public String getCondition() { return condition; }
        public void setCondition(String condition) { this.condition = condition; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public boolean isAcknowledged() { return acknowledged; }
        public void setAcknowledged(boolean acknowledged) { this.acknowledged = acknowledged; }
        
        public Map<String, Object> getMetadata() { return metadata; }
        public void setMetadata(Map<String, Object> metadata) { this.metadata = metadata; }
    }
    
    public static class DebugLogEntry {
        private String logId;
        private String component;
        private String level;
        private String message;
        private long timestamp;
        private Map<String, Object> context;
        private String threadName;
        
        // Getters and Setters
        public String getLogId() { return logId; }
        public void setLogId(String logId) { this.logId = logId; }
        
        public String getComponent() { return component; }
        public void setComponent(String component) { this.component = component; }
        
        public String getLevel() { return level; }
        public void setLevel(String level) { this.level = level; }
        
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public Map<String, Object> getContext() { return context; }
        public void setContext(Map<String, Object> context) { this.context = context; }
        
        public String getThreadName() { return threadName; }
        public void setThreadName(String threadName) { this.threadName = threadName; }
    }
    
    public static class ProfilingResult {
        private String profileId;
        private String profileName;
        private long startTime;
        private long endTime;
        private long duration;
        private Map<String, Long> methodTimes;
        private Map<String, Integer> methodCalls;
        private double totalCpuTime;
        private long memoryUsed;
        
        // Getters and Setters
        public String getProfileId() { return profileId; }
        public void setProfileId(String profileId) { this.profileId = profileId; }
        
        public String getProfileName() { return profileName; }
        public void setProfileName(String profileName) { this.profileName = profileName; }
        
        public long getStartTime() { return startTime; }
        public void setStartTime(long startTime) { this.startTime = startTime; }
        
        public long getEndTime() { return endTime; }
        public void setEndTime(long endTime) { this.endTime = endTime; }
        
        public long getDuration() { return duration; }
        public void setDuration(long duration) { this.duration = duration; }
        
        public Map<String, Long> getMethodTimes() { return methodTimes; }
        public void setMethodTimes(Map<String, Long> methodTimes) { this.methodTimes = methodTimes; }
        
        public Map<String, Integer> getMethodCalls() { return methodCalls; }
        public void setMethodCalls(Map<String, Integer> methodCalls) { this.methodCalls = methodCalls; }
        
        public double getTotalCpuTime() { return totalCpuTime; }
        public void setTotalCpuTime(double totalCpuTime) { this.totalCpuTime = totalCpuTime; }
        
        public long getMemoryUsed() { return memoryUsed; }
        public void setMemoryUsed(long memoryUsed) { this.memoryUsed = memoryUsed; }
    }
    
    public static class ConnectionTrace {
        private String connectionId;
        private String userId;
        private List<TraceEvent> events;
        private Map<String, Object> metadata;
        
        // Getters and Setters
        public String getConnectionId() { return connectionId; }
        public void setConnectionId(String connectionId) { this.connectionId = connectionId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public List<TraceEvent> getEvents() { return events; }
        public void setEvents(List<TraceEvent> events) { this.events = events; }
        
        public Map<String, Object> getMetadata() { return metadata; }
        public void setMetadata(Map<String, Object> metadata) { this.metadata = metadata; }
    }
    
    public static class MessageTrace {
        private String messageId;
        private List<TraceEvent> events;
        private Map<String, Object> metadata;
        
        // Getters and Setters
        public String getMessageId() { return messageId; }
        public void setMessageId(String messageId) { this.messageId = messageId; }
        
        public List<TraceEvent> getEvents() { return events; }
        public void setEvents(List<TraceEvent> events) { this.events = events; }
        
        public Map<String, Object> getMetadata() { return metadata; }
        public void setMetadata(Map<String, Object> metadata) { this.metadata = metadata; }
    }
    
    public static class TraceEvent {
        private long timestamp;
        private String eventType;
        private String description;
        private Map<String, Object> data;
        
        // Getters and Setters
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public String getEventType() { return eventType; }
        public void setEventType(String eventType) { this.eventType = eventType; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        
        public Map<String, Object> getData() { return data; }
        public void setData(Map<String, Object> data) { this.data = data; }
    }
}