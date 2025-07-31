package com.tiptech.tipqadatamodel.performance;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Database Query Optimizer for record locking operations
 * Provides optimized queries, caching, and performance monitoring for lock-related database operations
 * 
 * Author: Performance Optimization Agent
 * Date: 2025-07-31
 */
@Component
public class DatabaseQueryOptimizer {
    
    private static final Logger logger = LogManager.getLogger(DatabaseQueryOptimizer.class);
    
    @Autowired
    private DataSource dataSource;
    
    // Query performance metrics
    private final Map<String, QueryMetrics> queryMetrics = new ConcurrentHashMap<>();
    
    // Optimized SQL queries for record locking operations
    private static final String OPTIMIZED_LOCK_CHECK_QUERY = 
        "SELECT LOCK_BY, LOCK_DATE, LOGIN_NAME, SESSION_ID, G_LOCK_FILE_PK, MODULE_CODE, BUSINESS_UNIT " +
        "FROM G_LOCK_FILE glf " +
        "LEFT JOIN AC_IDS ac ON glf.LOCK_BY = ac.LOGIN_ID " +
        "WHERE glf.LOCK_SN = ? AND glf.MODULE_CODE = ? AND glf.BUSINESS_UNIT = ? " +
        "FOR UPDATE NOWAIT";
    
    private static final String OPTIMIZED_LOCK_CHECK_WITH_VALUE_QUERY = 
        "SELECT LOCK_BY, LOCK_DATE, LOGIN_NAME, SESSION_ID, G_LOCK_FILE_PK, MODULE_CODE, BUSINESS_UNIT " +
        "FROM G_LOCK_FILE glf " +
        "LEFT JOIN AC_IDS ac ON glf.LOCK_BY = ac.LOGIN_ID " +
        "WHERE glf.LOCK_SN = ? AND glf.MODULE_CODE = ? AND glf.LOCK_VALUE = ? AND glf.BUSINESS_UNIT = ? " +
        "FOR UPDATE NOWAIT";
    
    private static final String BATCH_LOCK_STATUS_QUERY = 
        "SELECT LOCK_SN, LOCK_BY, LOCK_DATE, LOGIN_NAME, SESSION_ID, MODULE_CODE, BUSINESS_UNIT " +
        "FROM G_LOCK_FILE glf " +
        "LEFT JOIN AC_IDS ac ON glf.LOCK_BY = ac.LOGIN_ID " +
        "WHERE (glf.LOCK_SN, glf.MODULE_CODE, glf.BUSINESS_UNIT) IN (%s)";
    
    private static final String EXPIRED_LOCKS_CLEANUP_QUERY = 
        "DELETE FROM G_LOCK_FILE " +
        "WHERE LOCK_DATE < ? AND SESSION_ID NOT IN " +
        "(SELECT SESSION_ID FROM AC_IDS WHERE LAST_ACTIVITY > ?)";
    
    /**
     * Optimized record lock check with performance monitoring
     */
    public Object[] determineRecordLockOptimized(long lockSN, String moduleCode, String businessUnit) throws SQLException {
        long startTime = System.currentTimeMillis();
        String queryKey = "determineRecordLock";
        
        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(OPTIMIZED_LOCK_CHECK_QUERY)) {
            
            ps.setLong(1, lockSN);
            ps.setString(2, moduleCode);
            ps.setString(3, businessUnit);
            
            try (ResultSet rs = ps.executeQuery()) {
                Object[] result = null;
                if (rs.next()) {
                    result = new Object[]{
                        rs.getString("LOCK_BY"),
                        rs.getTimestamp("LOCK_DATE"),
                        rs.getString("LOGIN_NAME"),
                        rs.getString("SESSION_ID"),
                        rs.getLong("G_LOCK_FILE_PK"),
                        rs.getString("MODULE_CODE"),
                        rs.getString("BUSINESS_UNIT")
                    };
                }
                
                recordQueryMetrics(queryKey, startTime, true);
                return result;
            }
        } catch (SQLException e) {
            recordQueryMetrics(queryKey, startTime, false);
            logger.error("Error in optimized record lock check for lockSN={}, moduleCode={}, businessUnit={}", 
                        lockSN, moduleCode, businessUnit, e);
            throw e;
        }
    }
    
    /**
     * Optimized record lock check with value parameter
     */
    public Object[] determineRecordLockWithValueOptimized(long lockSN, String moduleCode, String lockValue, String businessUnit) throws SQLException {
        long startTime = System.currentTimeMillis();
        String queryKey = "determineRecordLockWithValue";
        
        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(OPTIMIZED_LOCK_CHECK_WITH_VALUE_QUERY)) {
            
            ps.setLong(1, lockSN);
            ps.setString(2, moduleCode);
            ps.setString(3, lockValue);
            ps.setString(4, businessUnit);
            
            try (ResultSet rs = ps.executeQuery()) {
                Object[] result = null;
                if (rs.next()) {
                    result = new Object[]{
                        rs.getString("LOCK_BY"),
                        rs.getTimestamp("LOCK_DATE"),
                        rs.getString("LOGIN_NAME"),
                        rs.getString("SESSION_ID"),
                        rs.getLong("G_LOCK_FILE_PK"),
                        rs.getString("MODULE_CODE"),
                        rs.getString("BUSINESS_UNIT")
                    };
                }
                
                recordQueryMetrics(queryKey, startTime, true);
                return result;
            }
        } catch (SQLException e) {
            recordQueryMetrics(queryKey, startTime, false);
            logger.error("Error in optimized record lock check with value for lockSN={}, moduleCode={}, lockValue={}, businessUnit={}", 
                        lockSN, moduleCode, lockValue, businessUnit, e);
            throw e;
        }
    }
    
    /**
     * Batch lock status check for multiple records
     */
    public Map<String, Object[]> batchLockStatusCheck(Map<String, Object[]> lockRequests) throws SQLException {
        long startTime = System.currentTimeMillis();
        String queryKey = "batchLockStatus";
        Map<String, Object[]> results = new ConcurrentHashMap<>();
        
        if (lockRequests.isEmpty()) {
            return results;
        }
        
        // Build IN clause for batch query
        StringBuilder inClause = new StringBuilder();
        for (int i = 0; i < lockRequests.size(); i++) {
            if (i > 0) inClause.append(",");
            inClause.append("(?,?,?)");
        }
        
        String query = String.format(BATCH_LOCK_STATUS_QUERY, inClause.toString());
        
        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(query)) {
            
            int paramIndex = 1;
            for (Object[] request : lockRequests.values()) {
                ps.setLong(paramIndex++, (Long) request[0]); // lockSN
                ps.setString(paramIndex++, (String) request[1]); // moduleCode
                ps.setString(paramIndex++, (String) request[2]); // businessUnit
            }
            
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    String key = rs.getLong("LOCK_SN") + "_" + rs.getString("MODULE_CODE") + "_" + rs.getString("BUSINESS_UNIT");
                    Object[] result = new Object[]{
                        rs.getString("LOCK_BY"),
                        rs.getTimestamp("LOCK_DATE"),
                        rs.getString("LOGIN_NAME"),
                        rs.getString("SESSION_ID"),
                        rs.getString("MODULE_CODE"),
                        rs.getString("BUSINESS_UNIT")
                    };
                    results.put(key, result);
                }
                
                recordQueryMetrics(queryKey, startTime, true);
                return results;
            }
        } catch (SQLException e) {
            recordQueryMetrics(queryKey, startTime, false);
            logger.error("Error in batch lock status check", e);
            throw e;
        }
    }
    
    /**
     * Clean up expired locks based on session activity
     */
    public int cleanupExpiredLocks(int expiredMinutes) throws SQLException {
        long startTime = System.currentTimeMillis();
        String queryKey = "cleanupExpiredLocks";
        
        long expiredTime = System.currentTimeMillis() - (expiredMinutes * 60 * 1000L);
        java.sql.Timestamp expiredTimestamp = new java.sql.Timestamp(expiredTime);
        
        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(EXPIRED_LOCKS_CLEANUP_QUERY)) {
            
            ps.setTimestamp(1, expiredTimestamp);
            ps.setTimestamp(2, expiredTimestamp);
            
            int deletedCount = ps.executeUpdate();
            
            recordQueryMetrics(queryKey, startTime, true);
            logger.info("Cleaned up {} expired locks older than {} minutes", deletedCount, expiredMinutes);
            
            return deletedCount;
        } catch (SQLException e) {
            recordQueryMetrics(queryKey, startTime, false);
            logger.error("Error cleaning up expired locks", e);
            throw e;
        }
    }
    
    /**
     * Get database connection pool statistics
     */
    @Cacheable(value = "connectionPoolStats", key = "'pool_stats'")
    public ConnectionPoolStats getConnectionPoolStats() {
        try {
            // This is a generic approach - specific implementation depends on the connection pool used
            // (HikariCP, Tomcat JDBC, etc.)
            if (dataSource instanceof org.apache.tomcat.jdbc.pool.DataSource) {
                org.apache.tomcat.jdbc.pool.DataSource poolDS = (org.apache.tomcat.jdbc.pool.DataSource) dataSource;
                return new ConnectionPoolStats(
                    poolDS.getActive(),
                    poolDS.getIdle(),
                    poolDS.getSize(),
                    poolDS.getMaxActive(),
                    poolDS.getNumTestsPerEvictionRun()
                );
            }
        } catch (Exception e) {
            logger.warn("Could not retrieve connection pool statistics", e);
        }
        return new ConnectionPoolStats(0, 0, 0, 0, 0);
    }
    
    /**
     * Record query performance metrics
     */
    private void recordQueryMetrics(String queryKey, long startTime, boolean success) {
        long duration = System.currentTimeMillis() - startTime;
        QueryMetrics metrics = queryMetrics.computeIfAbsent(queryKey, k -> new QueryMetrics());
        metrics.recordExecution(duration, success);
        
        if (duration > 1000) { // Log slow queries (> 1 second)
            logger.warn("Slow query detected: {} took {}ms", queryKey, duration);
        }
    }
    
    /**
     * Get query performance metrics
     */
    public Map<String, QueryMetrics> getQueryMetrics() {
        return new ConcurrentHashMap<>(queryMetrics);
    }
    
    /**
     * Reset query metrics
     */
    public void resetQueryMetrics() {
        queryMetrics.clear();
        logger.info("Query performance metrics reset");
    }
    
    /**
     * Query performance metrics holder
     */
    public static class QueryMetrics {
        private final AtomicLong totalExecutions = new AtomicLong(0);
        private final AtomicLong successfulExecutions = new AtomicLong(0);
        private final AtomicLong failedExecutions = new AtomicLong(0);
        private final AtomicLong totalDuration = new AtomicLong(0);
        private volatile long minDuration = Long.MAX_VALUE;
        private volatile long maxDuration = 0;
        
        public void recordExecution(long duration, boolean success) {
            totalExecutions.incrementAndGet();
            totalDuration.addAndGet(duration);
            
            if (success) {
                successfulExecutions.incrementAndGet();
            } else {
                failedExecutions.incrementAndGet();
            }
            
            // Update min/max duration
            if (duration < minDuration) {
                minDuration = duration;
            }
            if (duration > maxDuration) {
                maxDuration = duration;
            }
        }
        
        public long getTotalExecutions() { return totalExecutions.get(); }
        public long getSuccessfulExecutions() { return successfulExecutions.get(); }
        public long getFailedExecutions() { return failedExecutions.get(); }
        public double getAverageDuration() { 
            return totalExecutions.get() > 0 ? (double) totalDuration.get() / totalExecutions.get() : 0;
        }
        public long getMinDuration() { return minDuration == Long.MAX_VALUE ? 0 : minDuration; }
        public long getMaxDuration() { return maxDuration; }
        public double getSuccessRate() {
            return totalExecutions.get() > 0 ? (double) successfulExecutions.get() / totalExecutions.get() : 0;
        }
    }
    
    /**
     * Connection pool statistics holder
     */
    public static class ConnectionPoolStats {
        private final int activeConnections;
        private final int idleConnections;
        private final int totalConnections;
        private final int maxConnections;
        private final int threadsAwaitingConnection;
        
        public ConnectionPoolStats(int active, int idle, int total, int max, int waiting) {
            this.activeConnections = active;
            this.idleConnections = idle;
            this.totalConnections = total;
            this.maxConnections = max;
            this.threadsAwaitingConnection = waiting;
        }
        
        public int getActiveConnections() { return activeConnections; }
        public int getIdleConnections() { return idleConnections; }
        public int getTotalConnections() { return totalConnections; }
        public int getMaxConnections() { return maxConnections; }
        public int getThreadsAwaitingConnection() { return threadsAwaitingConnection; }
        public double getUtilizationRate() { 
            return maxConnections > 0 ? (double) activeConnections / maxConnections : 0;
        }
    }
}