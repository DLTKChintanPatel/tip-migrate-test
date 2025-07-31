// LINT_TAG E9F6A2D4C7B1E5A8F3D6C9B2E7A1F4D8C5B9E2A6F1D7C3B8E4A9F2D5C1B6E8A3
//Agent 9: Database Performance Optimization Agent - 2025-07-31
package com.tiptech.tipqadatamodel.util;

import com.zaxxer.hikari.HikariDataSource;
import com.zaxxer.hikari.HikariPoolMXBean;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import javax.management.JMX;
import javax.management.MBeanServer;
import javax.management.ObjectName;
import javax.sql.DataSource;
import java.lang.management.ManagementFactory;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;

@Component
public class DatabasePerformanceMonitor {

    private static final Logger logger = LogManager.getLogger(DatabasePerformanceMonitor.class);
    
    @Autowired
    private DataSource dataSource;
    
    private HikariPoolMXBean poolMXBean;
    private boolean monitoringEnabled = true;
    
    public DatabasePerformanceMonitor() {
        initializePoolMonitoring();
    }
    
    private void initializePoolMonitoring() {
        try {
            MBeanServer mBeanServer = ManagementFactory.getPlatformMBeanServer();
            ObjectName poolName = new ObjectName("com.zaxxer.hikari:type=Pool (TIPLockOperationsPool)");
            poolMXBean = JMX.newMXBeanProxy(mBeanServer, poolName, HikariPoolMXBean.class);
            logger.info("HikariCP performance monitoring initialized successfully");
        } catch (Exception e) {
            logger.warn("Could not initialize HikariCP monitoring: " + e.getMessage());
            monitoringEnabled = false;
        }
    }
    
    public Map<String, Object> getConnectionPoolMetrics() {
        Map<String, Object> metrics = new HashMap<>();
        
        if (!monitoringEnabled || poolMXBean == null) {
            metrics.put("monitoring_status", "disabled");
            return metrics;
        }
        
        try {
            metrics.put("active_connections", poolMXBean.getActiveConnections());
            metrics.put("idle_connections", poolMXBean.getIdleConnections());
            metrics.put("total_connections", poolMXBean.getTotalConnections());
            metrics.put("threads_awaiting_connection", poolMXBean.getThreadsAwaitingConnection());
            metrics.put("monitoring_status", "active");
            
            // Calculate utilization percentage
            int totalConnections = poolMXBean.getTotalConnections();
            int activeConnections = poolMXBean.getActiveConnections();
            if (totalConnections > 0) {
                double utilization = (double) activeConnections / totalConnections * 100;
                metrics.put("pool_utilization_percent", Math.round(utilization * 100.0) / 100.0);
            }
            
            // Alert thresholds
            metrics.put("high_utilization_alert", activeConnections > (totalConnections * 0.8));
            metrics.put("threads_waiting_alert", poolMXBean.getThreadsAwaitingConnection() > 0);
            
        } catch (Exception e) {
            logger.error("Error retrieving connection pool metrics: " + e.getMessage());
            metrics.put("monitoring_status", "error");
            metrics.put("error_message", e.getMessage());
        }
        
        return metrics;
    }
    
    public Map<String, Object> getLockTablePerformanceMetrics() {
        Map<String, Object> metrics = new HashMap<>();
        
        try (Connection conn = dataSource.getConnection()) {
            
            // Get lock table statistics
            metrics.putAll(getLockTableStats(conn));
            
            // Get performance view statistics (if available)
            metrics.putAll(getPerformanceViewStats(conn));
            
        } catch (SQLException e) {
            logger.error("Error retrieving lock table performance metrics: " + e.getMessage());
            metrics.put("monitoring_status", "error");
            metrics.put("error_message", e.getMessage());
        }
        
        return metrics;
    }
    
    private Map<String, Object> getLockTableStats(Connection conn) throws SQLException {
        Map<String, Object> stats = new HashMap<>();
        
        String sql = "SELECT " +
                    "COUNT(*) as total_locks, " +
                    "COUNT(CASE WHEN RECORD_LOCKED = 'T' THEN 1 END) as active_locks, " +
                    "COUNT(DISTINCT SESSION_ID) as active_sessions, " +
                    "COUNT(DISTINCT LOCK_BY) as active_users, " +
                    "COUNT(DISTINCT MODULE_CODE) as active_modules " +
                    "FROM G_LOCK_FILE";
        
        try (PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {
            
            if (rs.next()) {
                stats.put("total_locks", rs.getInt("total_locks"));
                stats.put("active_locks", rs.getInt("active_locks"));
                stats.put("active_sessions", rs.getInt("active_sessions"));
                stats.put("active_users", rs.getInt("active_users"));
                stats.put("active_modules", rs.getInt("active_modules"));
                
                // Calculate lock efficiency
                int totalLocks = rs.getInt("total_locks");
                int activeLocks = rs.getInt("active_locks");
                if (totalLocks > 0) {
                    double lockEfficiency = (double) activeLocks / totalLocks * 100;
                    stats.put("lock_efficiency_percent", Math.round(lockEfficiency * 100.0) / 100.0);
                }
            }
        }
        
        return stats;
    }
    
    private Map<String, Object> getPerformanceViewStats(Connection conn) throws SQLException {
        Map<String, Object> stats = new HashMap<>();
        
        try {
            // Try to query the performance monitoring view
            String sql = "SELECT * FROM V_LOCK_PERFORMANCE_STATS";
            
            try (PreparedStatement stmt = conn.prepareStatement(sql);
                 ResultSet rs = stmt.executeQuery()) {
                
                if (rs.next()) {
                    stats.put("perf_view_total_locks", rs.getInt("total_locks"));
                    stats.put("perf_view_active_locks", rs.getInt("active_locks"));
                    stats.put("perf_view_active_sessions", rs.getInt("active_sessions"));
                    stats.put("perf_view_active_users", rs.getInt("active_users"));
                    stats.put("perf_view_active_modules", rs.getInt("active_modules"));
                    
                    // Get timestamp information
                    if (rs.getTimestamp("oldest_lock") != null) {
                        stats.put("oldest_lock_timestamp", rs.getTimestamp("oldest_lock"));
                    }
                    if (rs.getTimestamp("newest_lock") != null) {
                        stats.put("newest_lock_timestamp", rs.getTimestamp("newest_lock"));
                    }
                    
                    // Get average lock duration
                    if (rs.getObject("avg_lock_duration_minutes") != null) {
                        stats.put("avg_lock_duration_minutes", rs.getDouble("avg_lock_duration_minutes"));
                    }
                }
            }
            
        } catch (SQLException e) {
            // Performance view might not exist, log but don't fail
            logger.debug("Performance view V_LOCK_PERFORMANCE_STATS not available: " + e.getMessage());
            stats.put("performance_view_status", "not_available");
        }
        
        return stats;
    }
    
    public Map<String, Object> getIndexUsageMetrics() {
        Map<String, Object> metrics = new HashMap<>();
        
        try (Connection conn = dataSource.getConnection()) {
            
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                metrics.putAll(getOracleIndexUsage(conn));
            } else {
                metrics.putAll(getSqlServerIndexUsage(conn));
            }
            
        } catch (SQLException e) {
            logger.error("Error retrieving index usage metrics: " + e.getMessage());
            metrics.put("monitoring_status", "error");
            metrics.put("error_message", e.getMessage());
        }
        
        return metrics;
    }
    
    private Map<String, Object> getOracleIndexUsage(Connection conn) throws SQLException {
        Map<String, Object> metrics = new HashMap<>();
        
        // Oracle-specific index monitoring query
        String sql = "SELECT INDEX_NAME, NUM_ROWS, DISTINCT_KEYS " +
                    "FROM USER_INDEXES " +
                    "WHERE TABLE_NAME = 'G_LOCK_FILE' " +
                    "AND INDEX_NAME LIKE 'G_LOCK_FILE_PERF_%'";
        
        try (PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {
            
            int indexCount = 0;
            while (rs.next()) {
                indexCount++;
                String indexName = rs.getString("INDEX_NAME");
                metrics.put("oracle_index_" + indexName + "_rows", rs.getInt("NUM_ROWS"));
                metrics.put("oracle_index_" + indexName + "_distinct_keys", rs.getInt("DISTINCT_KEYS"));
            }
            metrics.put("oracle_performance_indexes_count", indexCount);
            
        } catch (SQLException e) {
            logger.debug("Oracle index usage metrics not available: " + e.getMessage());
        }
        
        return metrics;
    }
    
    private Map<String, Object> getSqlServerIndexUsage(Connection conn) throws SQLException {
        Map<String, Object> metrics = new HashMap<>();
        
        try {
            // Try to query the index usage monitoring view
            String sql = "SELECT * FROM V_LOCK_INDEX_USAGE";
            
            try (PreparedStatement stmt = conn.prepareStatement(sql);
                 ResultSet rs = stmt.executeQuery()) {
                
                int indexCount = 0;
                while (rs.next()) {
                    indexCount++;
                    String indexName = rs.getString("index_name");
                    metrics.put("sqlserver_index_" + indexName + "_seeks", rs.getInt("user_seeks"));
                    metrics.put("sqlserver_index_" + indexName + "_scans", rs.getInt("user_scans"));
                    metrics.put("sqlserver_index_" + indexName + "_lookups", rs.getInt("user_lookups"));
                    metrics.put("sqlserver_index_" + indexName + "_updates", rs.getInt("user_updates"));
                }
                metrics.put("sqlserver_performance_indexes_count", indexCount);
                
            }
            
        } catch (SQLException e) {
            logger.debug("SQL Server index usage view not available: " + e.getMessage());
        }
        
        return metrics;
    }
    
    public void logPerformanceMetrics() {
        if (!logger.isInfoEnabled()) {
            return;
        }
        
        try {
            Map<String, Object> poolMetrics = getConnectionPoolMetrics();
            Map<String, Object> lockMetrics = getLockTablePerformanceMetrics();
            
            logger.info("=== Database Performance Metrics ===");
            logger.info("Connection Pool - Active: {}, Idle: {}, Total: {}, Utilization: {}%", 
                       poolMetrics.get("active_connections"),
                       poolMetrics.get("idle_connections"),
                       poolMetrics.get("total_connections"),
                       poolMetrics.get("pool_utilization_percent"));
            
            logger.info("Lock Table - Total: {}, Active: {}, Sessions: {}, Users: {}, Efficiency: {}%",
                       lockMetrics.get("total_locks"),
                       lockMetrics.get("active_locks"),
                       lockMetrics.get("active_sessions"),
                       lockMetrics.get("active_users"),
                       lockMetrics.get("lock_efficiency_percent"));
            
            // Alert conditions
            if (Boolean.TRUE.equals(poolMetrics.get("high_utilization_alert"))) {
                logger.warn("HIGH CONNECTION POOL UTILIZATION DETECTED - Consider increasing pool size");
            }
            
            if (Boolean.TRUE.equals(poolMetrics.get("threads_waiting_alert"))) {
                logger.warn("THREADS WAITING FOR CONNECTIONS - Pool may be exhausted");
            }
            
        } catch (Exception e) {
            logger.error("Error logging performance metrics: " + e.getMessage());
        }
    }
    
    public boolean isPerformanceOptimal() {
        try {
            Map<String, Object> poolMetrics = getConnectionPoolMetrics();
            
            // Check for performance issues
            boolean highUtilization = Boolean.TRUE.equals(poolMetrics.get("high_utilization_alert"));
            boolean threadsWaiting = Boolean.TRUE.equals(poolMetrics.get("threads_waiting_alert"));
            
            return !highUtilization && !threadsWaiting;
            
        } catch (Exception e) {
            logger.error("Error checking performance status: " + e.getMessage());
            return false;
        }
    }
}