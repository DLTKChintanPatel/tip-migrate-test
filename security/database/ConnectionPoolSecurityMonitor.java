// LINT_TAG Security Database Access Foundation Agent - Connection Pool Security Monitor
package com.tiptech.tipqaweb.security.database;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.Scheduled;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.locks.ReentrantReadWriteLock;

/**
 * Connection Pool Security Monitor with Failover Mechanisms
 * Provides comprehensive connection pool management and monitoring:
 * - Real-time pool health monitoring
 * - Automatic failover to backup databases
 * - Connection leak detection and prevention
 * - Load balancing across multiple data sources
 * - Performance metrics and alerting
 * - Security breach detection and response
 * - Connection pool capacity management
 */
@Component
public class ConnectionPoolSecurityMonitor {
    
    private static final Logger logger = LogManager.getLogger(ConnectionPoolSecurityMonitor.class);
    private static final Logger auditLogger = LogManager.getLogger("CONNECTION_POOL_AUDIT");
    private static final Logger alertLogger = LogManager.getLogger("SECURITY_ALERTS");
    
    // Pool monitoring configuration
    @Value("${connection.pool.max.idle.minutes:30}")
    private int maxIdleMinutes;
    
    @Value("${connection.pool.max.connections:100}")
    private int maxConnections;
    
    @Value("${connection.pool.warning.threshold:80}")
    private int warningThreshold;
    
    @Value("${connection.pool.critical.threshold:95}")
    private int criticalThreshold;
    
    @Value("${connection.pool.health.check.interval:60000}")
    private long healthCheckInterval;
    
    // Pool state tracking
    private final Map<String, DataSourceInfo> dataSources = new ConcurrentHashMap<>();
    private final Map<String, ConnectionInfo> activeConnections = new ConcurrentHashMap<>();
    private final Map<String, AtomicInteger> userConnectionCounts = new ConcurrentHashMap<>();
    private final Map<String, Long> connectionLeakTimes = new ConcurrentHashMap<>();
    
    // Performance metrics
    private final AtomicLong totalConnectionsCreated = new AtomicLong(0);
    private final AtomicLong totalConnectionsReleased = new AtomicLong(0);
    private final AtomicLong connectionLeaksDetected = new AtomicLong(0);
    private final AtomicLong failoverEvents = new AtomicLong(0);
    
    private final ReentrantReadWriteLock monitorLock = new ReentrantReadWriteLock();
    
    @Autowired
    private DatabaseSecurityAuditor securityAuditor;
    
    // Failover management
    public enum DataSourceStatus {
        ACTIVE,
        DEGRADED,
        FAILED,
        MAINTENANCE
    }
    
    public enum FailoverTrigger {
        CONNECTION_TIMEOUT,
        EXCESSIVE_ERRORS,
        HEALTH_CHECK_FAILURE,
        MANUAL_TRIGGER,
        SECURITY_BREACH
    }
    
    /**
     * Initialize the connection pool monitor
     */
    public void initialize() {
        logger.info("Initializing Connection Pool Security Monitor");
        
        // Start monitoring threads
        startPoolHealthMonitoring();
        startConnectionLeakDetection();
        
        auditLogger.info("Connection Pool Security Monitor initialized - Max connections: {}, " +
                        "Warning threshold: {}%, Critical threshold: {}%", 
                        maxConnections, warningThreshold, criticalThreshold);
        
        logger.info("Connection pool monitor ready with {} configured data sources", dataSources.size());
    }
    
    /**
     * Register a data source for monitoring
     */
    public void registerDataSource(String dataSourceId, DataSource dataSource, boolean isPrimary, 
                                  String databaseType, String description) {
        logger.info("Registering data source: {} - {} (Primary: {})", dataSourceId, description, isPrimary);
        
        monitorLock.writeLock().lock();
        try {
            DataSourceInfo dsInfo = new DataSourceInfo(
                dataSourceId,
                dataSource,
                isPrimary,
                databaseType,
                description,
                DataSourceStatus.ACTIVE,
                Instant.now(),
                0,
                0,
                new AtomicInteger(0),
                new AtomicLong(0),
                new AtomicLong(0)
            );
            
            dataSources.put(dataSourceId, dsInfo);
            
            auditLogger.info("Data source registered: {} [{}] - Primary: {}", 
                           dataSourceId, databaseType, isPrimary);
            
        } finally {
            monitorLock.writeLock().unlock();
        }
    }
    
    /**
     * Get monitored connection from pool with failover support
     */
    public Connection getMonitoredConnection(String userId, String purpose) throws SQLException {
        logger.debug("Requesting monitored connection for user: {} purpose: {}", userId, purpose);
        
        // Check user connection limits
        validateUserConnectionLimits(userId);
        
        // Get primary data source or failover
        DataSourceInfo dataSourceInfo = selectAvailableDataSource();
        if (dataSourceInfo == null) {
            alertLogger.error("All data sources unavailable for user: {}", userId);
            throw new SQLException("No available data sources");
        }
        
        Connection connection = null;
        String connectionId = generateConnectionId();
        
        try {
            // Get connection from selected data source
            connection = dataSourceInfo.dataSource.getConnection();
            
            // Create connection info for monitoring
            ConnectionInfo connInfo = new ConnectionInfo(
                connectionId,
                userId,
                purpose,
                dataSourceInfo.id,
                connection,
                Instant.now(),
                Thread.currentThread().getId(),
                Thread.currentThread().getName()
            );
            
            // Track connection
            monitorLock.writeLock().lock();
            try {
                activeConnections.put(connectionId, connInfo);
                dataSourceInfo.activeConnections.incrementAndGet();
                userConnectionCounts.computeIfAbsent(userId, k -> new AtomicInteger(0)).incrementAndGet();
                totalConnectionsCreated.incrementAndGet();
            } finally {
                monitorLock.writeLock().unlock();
            }
            
            // Check pool capacity
            checkPoolCapacity(dataSourceInfo);
            
            auditLogger.info("Monitored connection created - ID: {}, User: {}, DataSource: {}, Purpose: {}", 
                           connectionId, userId, dataSourceInfo.id, purpose);
            
            return new MonitoredConnection(connection, connectionId, this);
            
        } catch (SQLException e) {
            // Handle connection failure
            handleConnectionFailure(dataSourceInfo, e);
            
            if (connection != null) {
                try {
                    connection.close();
                } catch (SQLException closeEx) {
                    logger.warn("Error closing failed connection", closeEx);
                }
            }
            
            throw new SQLException("Failed to create monitored connection: " + e.getMessage(), e);
        }
    }
    
    /**
     * Release monitored connection
     */
    public void releaseMonitoredConnection(String connectionId) {
        logger.debug("Releasing monitored connection: {}", connectionId);
        
        monitorLock.writeLock().lock();
        try {
            ConnectionInfo connInfo = activeConnections.remove(connectionId);
            if (connInfo != null) {
                // Update data source counters
                DataSourceInfo dsInfo = dataSources.get(connInfo.dataSourceId);
                if (dsInfo != null) {
                    dsInfo.activeConnections.decrementAndGet();
                }
                
                // Update user counters
                AtomicInteger userCount = userConnectionCounts.get(connInfo.userId);
                if (userCount != null) {
                    userCount.decrementAndGet();
                }
                
                totalConnectionsReleased.incrementAndGet();
                
                auditLogger.info("Monitored connection released - ID: {}, User: {}, Duration: {}ms", 
                               connectionId, connInfo.userId, 
                               System.currentTimeMillis() - connInfo.createdAt.toEpochMilli());
            }
            
        } finally {
            monitorLock.writeLock().unlock();
        }
    }
    
    /**
     * Trigger manual failover to backup data source
     */
    public void triggerFailover(String primaryDataSourceId, FailoverTrigger trigger, String reason) {
        logger.warn("Triggering failover from primary data source: {} - Trigger: {}, Reason: {}", 
                   primaryDataSourceId, trigger, reason);
        
        monitorLock.writeLock().lock();
        try {
            DataSourceInfo primaryDs = dataSources.get(primaryDataSourceId);
            if (primaryDs != null && primaryDs.isPrimary) {
                // Mark primary as failed
                primaryDs.status = DataSourceStatus.FAILED;
                primaryDs.lastHealthCheck = Instant.now();
                
                // Find backup data source
                DataSourceInfo backupDs = findBestBackupDataSource();
                if (backupDs != null) {
                    logger.info("Failing over to backup data source: {}", backupDs.id);
                    failoverEvents.incrementAndGet();
                    
                    auditLogger.error("Failover executed - From: {} To: {} Trigger: {} Reason: {}", 
                                    primaryDataSourceId, backupDs.id, trigger, reason);
                    
                    alertLogger.error("DATABASE FAILOVER ALERT: Primary {} failed, using backup {}", 
                                    primaryDataSourceId, backupDs.id);
                } else {
                    alertLogger.error("CRITICAL: No backup data source available after failover trigger");
                    throw new RuntimeException("No backup data source available");
                }
            }
            
        } finally {
            monitorLock.writeLock().unlock();
        }
    }
    
    /**
     * Perform health check on all data sources
     */
    @Scheduled(fixedDelayString = "${connection.pool.health.check.interval:60000}")
    public void performHealthChecks() {
        logger.debug("Performing health checks on all data sources");
        
        monitorLock.readLock().lock();
        try {
            for (DataSourceInfo dsInfo : dataSources.values()) {
                performDataSourceHealthCheck(dsInfo);
            }
        } finally {
            monitorLock.readLock().unlock();
        }
    }
    
    /**
     * Detect and handle connection leaks
     */
    @Scheduled(fixedRate = 300000) // Every 5 minutes
    public void detectConnectionLeaks() {
        logger.debug("Checking for connection leaks");
        
        long currentTime = System.currentTimeMillis();
        long maxIdleTimeMs = maxIdleMinutes * 60 * 1000;
        
        List<String> leakedConnections = new ArrayList<>();
        
        monitorLock.readLock().lock();
        try {
            for (Map.Entry<String, ConnectionInfo> entry : activeConnections.entrySet()) {
                ConnectionInfo connInfo = entry.getValue();
                long connectionAge = currentTime - connInfo.createdAt.toEpochMilli();
                
                if (connectionAge > maxIdleTimeMs) {
                    leakedConnections.add(entry.getKey());
                }
            }
        } finally {
            monitorLock.readLock().unlock();
        }
        
        // Handle leaked connections
        for (String connectionId : leakedConnections) {
            handleConnectionLeak(connectionId);
        }
        
        if (!leakedConnections.isEmpty()) {
            logger.warn("Detected {} connection leaks", leakedConnections.size());
            connectionLeaksDetected.addAndGet(leakedConnections.size());
        }
    }
    
    /**
     * Get pool statistics
     */
    public PoolStatistics getPoolStatistics() {
        monitorLock.readLock().lock();
        try {
            int totalActiveConnections = activeConnections.size();
            int totalDataSources = dataSources.size();
            int healthyDataSources = (int) dataSources.values().stream()
                .filter(ds -> ds.status == DataSourceStatus.ACTIVE)
                .count();
            
            Map<String, Integer> connectionsByDataSource = new HashMap<>();
            for (DataSourceInfo dsInfo : dataSources.values()) {
                connectionsByDataSource.put(dsInfo.id, dsInfo.activeConnections.get());
            }
            
            return new PoolStatistics(
                totalActiveConnections,
                maxConnections,
                totalDataSources,
                healthyDataSources,
                connectionsByDataSource,
                totalConnectionsCreated.get(),
                totalConnectionsReleased.get(),
                connectionLeaksDetected.get(),
                failoverEvents.get()
            );
            
        } finally {
            monitorLock.readLock().unlock();
        }
    }
    
    /**
     * Private helper methods
     */
    
    private void validateUserConnectionLimits(String userId) throws SQLException {
        AtomicInteger userCount = userConnectionCounts.get(userId);
        int currentConnections = (userCount != null) ? userCount.get() : 0;
        
        // Implement per-user connection limits
        int userLimit = 20; // This could be configurable per user/role
        
        if (currentConnections >= userLimit) {
            auditLogger.warn("User connection limit exceeded: {} ({} connections)", userId, currentConnections);
            throw new SQLException("User connection limit exceeded: " + userId);
        }
    }
    
    private DataSourceInfo selectAvailableDataSource() {
        monitorLock.readLock().lock();
        try {
            // First, try to get primary active data source
            for (DataSourceInfo dsInfo : dataSources.values()) {
                if (dsInfo.isPrimary && dsInfo.status == DataSourceStatus.ACTIVE) {
                    return dsInfo;
                }
            }
            
            // If no primary active, get any active data source
            for (DataSourceInfo dsInfo : dataSources.values()) {
                if (dsInfo.status == DataSourceStatus.ACTIVE) {
                    return dsInfo;
                }
            }
            
            // No active data sources available
            return null;
            
        } finally {
            monitorLock.readLock().unlock();
        }
    }
    
    private DataSourceInfo findBestBackupDataSource() {
        return dataSources.values().stream()
            .filter(ds -> !ds.isPrimary && ds.status == DataSourceStatus.ACTIVE)
            .min(Comparator.comparingInt(ds -> ds.activeConnections.get()))
            .orElse(null);
    }
    
    private void checkPoolCapacity(DataSourceInfo dataSourceInfo) {
        int activeCount = dataSourceInfo.activeConnections.get();
        double utilizationPercent = (double) activeCount / maxConnections * 100;
        
        if (utilizationPercent >= criticalThreshold) {
            alertLogger.error("CRITICAL: Connection pool utilization at {}% for data source: {}", 
                            utilizationPercent, dataSourceInfo.id);
        } else if (utilizationPercent >= warningThreshold) {
            alertLogger.warn("WARNING: Connection pool utilization at {}% for data source: {}", 
                           utilizationPercent, dataSourceInfo.id);
        }
    }
    
    private void handleConnectionFailure(DataSourceInfo dataSourceInfo, SQLException e) {
        logger.error("Connection failure on data source: {} - {}", dataSourceInfo.id, e.getMessage());
        
        dataSourceInfo.errorCount++;
        dataSourceInfo.lastError = Instant.now();
        
        // Check if we should trigger failover
        if (dataSourceInfo.errorCount > 5 && dataSourceInfo.isPrimary) {
            triggerFailover(dataSourceInfo.id, FailoverTrigger.EXCESSIVE_ERRORS, 
                          "Too many connection errors: " + dataSourceInfo.errorCount);
        }
        
        auditLogger.error("Connection failure recorded for data source: {} - Error count: {}", 
                        dataSourceInfo.id, dataSourceInfo.errorCount);
    }
    
    private void performDataSourceHealthCheck(DataSourceInfo dsInfo) {
        try (Connection testConnection = dsInfo.dataSource.getConnection()) {
            // Simple connectivity test
            if (testConnection.isValid(5)) {
                if (dsInfo.status == DataSourceStatus.FAILED) {
                    logger.info("Data source recovered: {}", dsInfo.id);
                    dsInfo.status = DataSourceStatus.ACTIVE;
                    dsInfo.errorCount = 0;
                }
                dsInfo.lastHealthCheck = Instant.now();
                dsInfo.successfulHealthChecks.incrementAndGet();
            } else {
                handleHealthCheckFailure(dsInfo);
            }
        } catch (SQLException e) {
            handleHealthCheckFailure(dsInfo);
        }
    }
    
    private void handleHealthCheckFailure(DataSourceInfo dsInfo) {
        logger.warn("Health check failed for data source: {}", dsInfo.id);
        dsInfo.status = DataSourceStatus.DEGRADED;
        dsInfo.errorCount++;
        dsInfo.failedHealthChecks.incrementAndGet();
        
        if (dsInfo.errorCount > 3) {
            dsInfo.status = DataSourceStatus.FAILED;
            if (dsInfo.isPrimary) {
                triggerFailover(dsInfo.id, FailoverTrigger.HEALTH_CHECK_FAILURE, 
                              "Repeated health check failures");
            }
        }
    }
    
    private void handleConnectionLeak(String connectionId) {
        logger.warn("Handling connection leak: {}", connectionId);
        
        ConnectionInfo connInfo = activeConnections.get(connectionId);
        if (connInfo != null) {
            try {
                // Force close the leaked connection
                connInfo.connection.close();
                
                auditLogger.warn("Connection leak closed - ID: {}, User: {}, Age: {}ms", 
                               connectionId, connInfo.userId,
                               System.currentTimeMillis() - connInfo.createdAt.toEpochMilli());
                
            } catch (SQLException e) {
                logger.error("Error closing leaked connection: {}", connectionId, e);
            } finally {
                releaseMonitoredConnection(connectionId);
            }
        }
    }
    
    private void startPoolHealthMonitoring() {
        // Health monitoring is handled by @Scheduled methods
        logger.info("Pool health monitoring started");
    }
    
    private void startConnectionLeakDetection() {
        // Connection leak detection is handled by @Scheduled methods
        logger.info("Connection leak detection started");
    }
    
    private String generateConnectionId() {
        return "CONN_" + System.currentTimeMillis() + "_" + Thread.currentThread().getId();
    }
    
    // Data classes
    
    /**
     * Data source information holder
     */
    private static class DataSourceInfo {
        public final String id;
        public final DataSource dataSource;
        public final boolean isPrimary;
        public final String databaseType;
        public final String description;
        public DataSourceStatus status;
        public Instant lastHealthCheck;
        public int errorCount;
        public Instant lastError;
        public final AtomicInteger activeConnections;
        public final AtomicLong successfulHealthChecks;
        public final AtomicLong failedHealthChecks;
        
        public DataSourceInfo(String id, DataSource dataSource, boolean isPrimary, String databaseType,
                            String description, DataSourceStatus status, Instant lastHealthCheck,
                            int errorCount, int lastError, AtomicInteger activeConnections,
                            AtomicLong successfulHealthChecks, AtomicLong failedHealthChecks) {
            this.id = id;
            this.dataSource = dataSource;
            this.isPrimary = isPrimary;
            this.databaseType = databaseType;
            this.description = description;
            this.status = status;
            this.lastHealthCheck = lastHealthCheck;
            this.errorCount = errorCount;
            this.lastError = Instant.ofEpochMilli(lastError);
            this.activeConnections = activeConnections;
            this.successfulHealthChecks = successfulHealthChecks;
            this.failedHealthChecks = failedHealthChecks;
        }
    }
    
    /**
     * Connection information holder
     */
    private static class ConnectionInfo {
        public final String connectionId;
        public final String userId;
        public final String purpose;
        public final String dataSourceId;
        public final Connection connection;
        public final Instant createdAt;
        public final long threadId;
        public final String threadName;
        
        public ConnectionInfo(String connectionId, String userId, String purpose, String dataSourceId,
                            Connection connection, Instant createdAt, long threadId, String threadName) {
            this.connectionId = connectionId;
            this.userId = userId;
            this.purpose = purpose;
            this.dataSourceId = dataSourceId;
            this.connection = connection;
            this.createdAt = createdAt;
            this.threadId = threadId;
            this.threadName = threadName;
        }
    }
    
    /**
     * Pool statistics holder
     */
    public static class PoolStatistics {
        public final int activeConnections;
        public final int maxConnections;
        public final int totalDataSources;
        public final int healthyDataSources;
        public final Map<String, Integer> connectionsByDataSource;
        public final long totalConnectionsCreated;
        public final long totalConnectionsReleased;
        public final long connectionLeaksDetected;
        public final long failoverEvents;
        
        public PoolStatistics(int activeConnections, int maxConnections, int totalDataSources,
                            int healthyDataSources, Map<String, Integer> connectionsByDataSource,
                            long totalConnectionsCreated, long totalConnectionsReleased,
                            long connectionLeaksDetected, long failoverEvents) {
            this.activeConnections = activeConnections;
            this.maxConnections = maxConnections;
            this.totalDataSources = totalDataSources;
            this.healthyDataSources = healthyDataSources;
            this.connectionsByDataSource = connectionsByDataSource;
            this.totalConnectionsCreated = totalConnectionsCreated;
            this.totalConnectionsReleased = totalConnectionsReleased;
            this.connectionLeaksDetected = connectionLeaksDetected;
            this.failoverEvents = failoverEvents;
        }
        
        public double getUtilizationPercentage() {
            return (double) activeConnections / maxConnections * 100.0;
        }
        
        @Override
        public String toString() {
            return String.format("PoolStats{active=%d/%d (%.1f%%), dataSources=%d/%d, created=%d, released=%d, leaks=%d, failovers=%d}",
                               activeConnections, maxConnections, getUtilizationPercentage(),
                               healthyDataSources, totalDataSources, totalConnectionsCreated,
                               totalConnectionsReleased, connectionLeaksDetected, failoverEvents);
        }
    }
    
    /**
     * Monitored connection wrapper
     */
    private static class MonitoredConnection implements Connection {
        private final Connection wrappedConnection;
        private final String connectionId;
        private final ConnectionPoolSecurityMonitor monitor;
        
        public MonitoredConnection(Connection connection, String connectionId, 
                                 ConnectionPoolSecurityMonitor monitor) {
            this.wrappedConnection = connection;
            this.connectionId = connectionId;
            this.monitor = monitor;
        }
        
        @Override
        public void close() throws SQLException {
            try {
                wrappedConnection.close();
            } finally {
                monitor.releaseMonitoredConnection(connectionId);
            }
        }
        
        // Delegate all other methods to the wrapped connection
        // (Implementation would include all Connection interface methods)
        // For brevity, showing key methods only
        
        @Override
        public java.sql.Statement createStatement() throws SQLException {
            return wrappedConnection.createStatement();
        }
        
        @Override
        public java.sql.PreparedStatement prepareStatement(String sql) throws SQLException {
            return wrappedConnection.prepareStatement(sql);
        }
        
        @Override
        public boolean isClosed() throws SQLException {
            return wrappedConnection.isClosed();
        }
        
        @Override
        public boolean isReadOnly() throws SQLException {
            return wrappedConnection.isReadOnly();
        }
        
        @Override
        public void setReadOnly(boolean readOnly) throws SQLException {
            wrappedConnection.setReadOnly(readOnly);
        }
        
        // Additional Connection interface methods would be implemented here...
        // Delegating to wrappedConnection for all operations
        
        @Override
        public java.sql.CallableStatement prepareCall(String sql) throws SQLException {
            return wrappedConnection.prepareCall(sql);
        }

        @Override
        public String nativeSQL(String sql) throws SQLException {
            return wrappedConnection.nativeSQL(sql);
        }

        @Override
        public void setAutoCommit(boolean autoCommit) throws SQLException {
            wrappedConnection.setAutoCommit(autoCommit);
        }

        @Override
        public boolean getAutoCommit() throws SQLException {
            return wrappedConnection.getAutoCommit();
        }

        @Override
        public void commit() throws SQLException {
            wrappedConnection.commit();
        }

        @Override
        public void rollback() throws SQLException {
            wrappedConnection.rollback();
        }

        @Override
        public java.sql.DatabaseMetaData getMetaData() throws SQLException {
            return wrappedConnection.getMetaData();
        }

        @Override
        public void setCatalog(String catalog) throws SQLException {
            wrappedConnection.setCatalog(catalog);
        }

        @Override
        public String getCatalog() throws SQLException {
            return wrappedConnection.getCatalog();
        }

        @Override
        public void setTransactionIsolation(int level) throws SQLException {
            wrappedConnection.setTransactionIsolation(level);
        }

        @Override
        public int getTransactionIsolation() throws SQLException {
            return wrappedConnection.getTransactionIsolation();
        }

        @Override
        public java.sql.SQLWarning getWarnings() throws SQLException {
            return wrappedConnection.getWarnings();
        }

        @Override
        public void clearWarnings() throws SQLException {
            wrappedConnection.clearWarnings();
        }

        @Override
        public java.sql.Statement createStatement(int resultSetType, int resultSetConcurrency) throws SQLException {
            return wrappedConnection.createStatement(resultSetType, resultSetConcurrency);
        }

        @Override
        public java.sql.PreparedStatement prepareStatement(String sql, int resultSetType, int resultSetConcurrency) throws SQLException {
            return wrappedConnection.prepareStatement(sql, resultSetType, resultSetConcurrency);
        }

        @Override
        public java.sql.CallableStatement prepareCall(String sql, int resultSetType, int resultSetConcurrency) throws SQLException {
            return wrappedConnection.prepareCall(sql, resultSetType, resultSetConcurrency);
        }

        @Override
        public Map<String, Class<?>> getTypeMap() throws SQLException {
            return wrappedConnection.getTypeMap();
        }

        @Override
        public void setTypeMap(Map<String, Class<?>> map) throws SQLException {
            wrappedConnection.setTypeMap(map);
        }

        @Override
        public void setHoldability(int holdability) throws SQLException {
            wrappedConnection.setHoldability(holdability);
        }

        @Override
        public int getHoldability() throws SQLException {
            return wrappedConnection.getHoldability();
        }

        @Override
        public java.sql.Savepoint setSavepoint() throws SQLException {
            return wrappedConnection.setSavepoint();
        }

        @Override
        public java.sql.Savepoint setSavepoint(String name) throws SQLException {
            return wrappedConnection.setSavepoint(name);
        }

        @Override
        public void rollback(java.sql.Savepoint savepoint) throws SQLException {
            wrappedConnection.rollback(savepoint);
        }

        @Override
        public void releaseSavepoint(java.sql.Savepoint savepoint) throws SQLException {
            wrappedConnection.releaseSavepoint(savepoint);
        }

        @Override
        public java.sql.Statement createStatement(int resultSetType, int resultSetConcurrency, int resultSetHoldability) throws SQLException {
            return wrappedConnection.createStatement(resultSetType, resultSetConcurrency, resultSetHoldability);
        }

        @Override
        public java.sql.PreparedStatement prepareStatement(String sql, int resultSetType, int resultSetConcurrency, int resultSetHoldability) throws SQLException {
            return wrappedConnection.prepareStatement(sql, resultSetType, resultSetConcurrency, resultSetHoldability);
        }

        @Override
        public java.sql.CallableStatement prepareCall(String sql, int resultSetType, int resultSetConcurrency, int resultSetHoldability) throws SQLException {
            return wrappedConnection.prepareCall(sql, resultSetType, resultSetConcurrency, resultSetHoldability);
        }

        @Override
        public java.sql.PreparedStatement prepareStatement(String sql, int autoGeneratedKeys) throws SQLException {
            return wrappedConnection.prepareStatement(sql, autoGeneratedKeys);
        }

        @Override
        public java.sql.PreparedStatement prepareStatement(String sql, int[] columnIndexes) throws SQLException {
            return wrappedConnection.prepareStatement(sql, columnIndexes);
        }

        @Override
        public java.sql.PreparedStatement prepareStatement(String sql, String[] columnNames) throws SQLException {
            return wrappedConnection.prepareStatement(sql, columnNames);
        }

        @Override
        public java.sql.Clob createClob() throws SQLException {
            return wrappedConnection.createClob();
        }

        @Override
        public java.sql.Blob createBlob() throws SQLException {
            return wrappedConnection.createBlob();
        }

        @Override
        public java.sql.NClob createNClob() throws SQLException {
            return wrappedConnection.createNClob();
        }

        @Override
        public java.sql.SQLXML createSQLXML() throws SQLException {
            return wrappedConnection.createSQLXML();
        }

        @Override
        public boolean isValid(int timeout) throws SQLException {
            return wrappedConnection.isValid(timeout);
        }

        @Override
        public void setClientInfo(String name, String value) throws java.sql.SQLClientInfoException {
            wrappedConnection.setClientInfo(name, value);
        }

        @Override
        public void setClientInfo(Properties properties) throws java.sql.SQLClientInfoException {
            wrappedConnection.setClientInfo(properties);
        }

        @Override
        public String getClientInfo(String name) throws SQLException {
            return wrappedConnection.getClientInfo(name);
        }

        @Override
        public Properties getClientInfo() throws SQLException {
            return wrappedConnection.getClientInfo();
        }

        @Override
        public java.sql.Array createArrayOf(String typeName, Object[] elements) throws SQLException {
            return wrappedConnection.createArrayOf(typeName, elements);
        }

        @Override
        public java.sql.Struct createStruct(String typeName, Object[] attributes) throws SQLException {
            return wrappedConnection.createStruct(typeName, attributes);
        }

        @Override
        public void setSchema(String schema) throws SQLException {
            wrappedConnection.setSchema(schema);
        }

        @Override
        public String getSchema() throws SQLException {
            return wrappedConnection.getSchema();
        }

        @Override
        public void abort(java.util.concurrent.Executor executor) throws SQLException {
            wrappedConnection.abort(executor);
        }

        @Override
        public void setNetworkTimeout(java.util.concurrent.Executor executor, int milliseconds) throws SQLException {
            wrappedConnection.setNetworkTimeout(executor, milliseconds);
        }

        @Override
        public int getNetworkTimeout() throws SQLException {
            return wrappedConnection.getNetworkTimeout();
        }

        @Override
        public <T> T unwrap(Class<T> iface) throws SQLException {
            return wrappedConnection.unwrap(iface);
        }

        @Override
        public boolean isWrapperFor(Class<?> iface) throws SQLException {
            return wrappedConnection.isWrapperFor(iface);
        }
    }
}