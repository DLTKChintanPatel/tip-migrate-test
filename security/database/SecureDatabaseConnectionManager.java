// LINT_TAG Security Database Access Foundation Agent - Secure Database Connection Manager
package com.tiptech.tipqaweb.security.database;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import javax.sql.DataSource;
import java.security.SecureRandom;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.Base64;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.locks.ReentrantReadWriteLock;

/**
 * Secure Database Connection Manager for TIP System
 * Provides enterprise-grade security for database connections with:
 * - Read-only connection enforcement
 * - Connection pooling with security monitoring
 * - Credential encryption and secure management
 * - Audit logging for all database access
 * - Multi-database support (Oracle/SQL Server)
 * - Connection rate limiting and monitoring
 */
@Component
public class SecureDatabaseConnectionManager {
    
    private static final Logger logger = LogManager.getLogger(SecureDatabaseConnectionManager.class);
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    
    // Connection security constants
    private static final int MAX_CONNECTIONS_PER_USER = 10;
    private static final int CONNECTION_TIMEOUT_MINUTES = 30;
    private static final String ENCRYPTION_ALGORITHM = "AES";
    private static final String CIPHER_TRANSFORMATION = "AES/ECB/PKCS5Padding";
    
    // Connection monitoring
    private final Map<String, AtomicInteger> userConnectionCounts = new ConcurrentHashMap<>();
    private final Map<String, Long> connectionCreationTimes = new ConcurrentHashMap<>();
    private final ReentrantReadWriteLock connectionLock = new ReentrantReadWriteLock();
    
    // Encryption key for sensitive data
    private SecretKey encryptionKey;
    
    @Autowired
    private DataSource primaryDataSource;
    
    @Autowired
    private DatabaseSecurityAuditor securityAuditor;
    
    @Autowired
    private ConnectionPoolSecurityMonitor poolMonitor;
    
    /**
     * Initialize the secure connection manager
     */
    public void initialize() throws Exception {
        logger.info("Initializing Secure Database Connection Manager");
        
        // Generate encryption key for credential security
        KeyGenerator keyGen = KeyGenerator.getInstance(ENCRYPTION_ALGORITHM);
        keyGen.init(256, new SecureRandom());
        this.encryptionKey = keyGen.generateKey();
        
        // Initialize security components
        securityAuditor.initialize();
        poolMonitor.initialize();
        
        auditLogger.info("Secure Database Connection Manager initialized successfully");
    }
    
    /**
     * Get a secure read-only database connection
     * @param userId User requesting the connection
     * @param purpose Purpose of the connection for audit trail
     * @return Secure read-only connection
     */
    @PreAuthorize("hasRole('DATABASE_READ_ACCESS')")
    @Transactional(readOnly = true)
    public SecureConnection getReadOnlyConnection(String userId, String purpose) throws SQLException {
        logger.debug("Requesting read-only connection for user: {} purpose: {}", userId, purpose);
        
        // Validate user and check rate limits
        validateUserAccess(userId);
        checkConnectionLimits(userId);
        
        Connection connection = null;
        String connectionId = generateConnectionId();
        
        try {
            connectionLock.writeLock().lock();
            
            // Get connection from pool
            connection = primaryDataSource.getConnection();
            
            // Enforce read-only mode
            connection.setReadOnly(true);
            connection.setAutoCommit(false);
            
            // Set connection timeout
            connection.setNetworkTimeout(null, CONNECTION_TIMEOUT_MINUTES * 60 * 1000);
            
            // Track connection
            trackNewConnection(userId, connectionId);
            
            // Create secure wrapper
            SecureConnection secureConnection = new SecureConnection(
                connection, 
                connectionId, 
                userId, 
                purpose,
                this
            );
            
            // Audit the connection creation
            securityAuditor.auditConnectionCreated(userId, connectionId, purpose, getClientInfo());
            
            logger.info("Read-only connection created successfully - User: {}, ID: {}, Purpose: {}", 
                       userId, connectionId, purpose);
            
            return secureConnection;
            
        } catch (SQLException e) {
            if (connection != null) {
                try {
                    connection.close();
                } catch (SQLException closeEx) {
                    logger.warn("Failed to close connection after error", closeEx);
                }
            }
            
            auditLogger.error("Failed to create secure connection for user: {} - {}", userId, e.getMessage());
            throw new SQLException("Failed to create secure database connection", e);
            
        } finally {
            connectionLock.writeLock().unlock();
        }
    }
    
    /**
     * Get connection for specific database type with enhanced security
     */
    @PreAuthorize("hasRole('DATABASE_READ_ACCESS')")
    public SecureConnection getConnectionForDatabase(String userId, DatabaseType dbType, String purpose) throws SQLException {
        logger.debug("Requesting {} connection for user: {}", dbType, userId);
        
        validateUserAccess(userId);
        checkConnectionLimits(userId);
        
        DataSource targetDataSource = getDataSourceForType(dbType);
        Connection connection = targetDataSource.getConnection();
        
        // Apply database-specific security configurations
        applyDatabaseSpecificSecurity(connection, dbType);
        
        String connectionId = generateConnectionId();
        trackNewConnection(userId, connectionId);
        
        SecureConnection secureConnection = new SecureConnection(
            connection, connectionId, userId, purpose, this
        );
        
        securityAuditor.auditConnectionCreated(userId, connectionId, purpose + " [" + dbType + "]", getClientInfo());
        
        return secureConnection;
    }
    
    /**
     * Release a secure connection
     */
    public void releaseConnection(String connectionId, String userId) {
        logger.debug("Releasing connection {} for user {}", connectionId, userId);
        
        try {
            connectionLock.writeLock().lock();
            
            // Update connection tracking
            AtomicInteger userCount = userConnectionCounts.get(userId);
            if (userCount != null) {
                userCount.decrementAndGet();
            }
            
            connectionCreationTimes.remove(connectionId);
            
            // Audit connection release
            securityAuditor.auditConnectionReleased(userId, connectionId);
            
        } finally {
            connectionLock.writeLock().unlock();
        }
    }
    
    /**
     * Encrypt sensitive database credentials
     */
    public String encryptCredential(String credential) throws Exception {
        Cipher cipher = Cipher.getInstance(CIPHER_TRANSFORMATION);
        cipher.init(Cipher.ENCRYPT_MODE, encryptionKey);
        byte[] encryptedBytes = cipher.doFinal(credential.getBytes());
        return Base64.getEncoder().encodeToString(encryptedBytes);
    }
    
    /**
     * Decrypt sensitive database credentials
     */
    public String decryptCredential(String encryptedCredential) throws Exception {
        Cipher cipher = Cipher.getInstance(CIPHER_TRANSFORMATION);
        cipher.init(Cipher.DECRYPT_MODE, encryptionKey);
        byte[] decodedBytes = Base64.getDecoder().decode(encryptedCredential);
        byte[] decryptedBytes = cipher.doFinal(decodedBytes);
        return new String(decryptedBytes);
    }
    
    /**
     * Validate user access permissions
     */
    private void validateUserAccess(String userId) throws SQLException {
        if (userId == null || userId.trim().isEmpty()) {
            auditLogger.warn("Connection request with null or empty user ID");
            throw new SQLException("Invalid user ID for database connection");
        }
        
        // Additional user validation logic can be added here
        logger.debug("User access validated for: {}", userId);
    }
    
    /**
     * Check connection limits per user
     */
    private void checkConnectionLimits(String userId) throws SQLException {
        AtomicInteger userCount = userConnectionCounts.computeIfAbsent(userId, k -> new AtomicInteger(0));
        
        if (userCount.get() >= MAX_CONNECTIONS_PER_USER) {
            auditLogger.warn("Connection limit exceeded for user: {} ({})", userId, userCount.get());
            throw new SQLException("Maximum connections exceeded for user: " + userId);
        }
    }
    
    /**
     * Track new connection creation
     */
    private void trackNewConnection(String userId, String connectionId) {
        AtomicInteger userCount = userConnectionCounts.computeIfAbsent(userId, k -> new AtomicInteger(0));
        userCount.incrementAndGet();
        connectionCreationTimes.put(connectionId, System.currentTimeMillis());
        
        logger.debug("Connection tracked - User: {}, ID: {}, Count: {}", userId, connectionId, userCount.get());
    }
    
    /**
     * Generate unique connection identifier
     */
    private String generateConnectionId() {
        return "CONN-" + System.currentTimeMillis() + "-" + Thread.currentThread().getId();
    }
    
    /**
     * Get client information for audit trail
     */
    private String getClientInfo() {
        // Implementation would extract client IP, user agent, etc.
        return "CLIENT_INFO_PLACEHOLDER";
    }
    
    /**
     * Get data source for specific database type
     */
    private DataSource getDataSourceForType(DatabaseType dbType) throws SQLException {
        // Implementation would route to appropriate data source
        // For now, return primary data source
        return primaryDataSource;
    }
    
    /**
     * Apply database-specific security configurations
     */
    private void applyDatabaseSpecificSecurity(Connection connection, DatabaseType dbType) throws SQLException {
        connection.setReadOnly(true);
        connection.setAutoCommit(false);
        
        // Database-specific security settings
        switch (dbType) {
            case ORACLE:
                // Oracle-specific security settings
                break;
            case SQL_SERVER:
                // SQL Server-specific security settings
                break;
            default:
                logger.warn("Unknown database type: {}", dbType);
        }
    }
    
    /**
     * Get current connection statistics
     */
    public ConnectionStatistics getConnectionStatistics() {
        connectionLock.readLock().lock();
        try {
            int totalConnections = userConnectionCounts.values().stream()
                .mapToInt(AtomicInteger::get)
                .sum();
                
            return new ConnectionStatistics(
                totalConnections,
                userConnectionCounts.size(),
                connectionCreationTimes.size()
            );
        } finally {
            connectionLock.readLock().unlock();
        }
    }
    
    /**
     * Cleanup expired connections
     */
    public void cleanupExpiredConnections() {
        logger.debug("Starting cleanup of expired connections");
        
        connectionLock.writeLock().lock();
        try {
            long currentTime = System.currentTimeMillis();
            long timeoutMillis = CONNECTION_TIMEOUT_MINUTES * 60 * 1000;
            
            connectionCreationTimes.entrySet().removeIf(entry -> {
                boolean expired = (currentTime - entry.getValue()) > timeoutMillis;
                if (expired) {
                    logger.info("Cleaning up expired connection: {}", entry.getKey());
                    auditLogger.info("Connection expired and cleaned up: {}", entry.getKey());
                }
                return expired;
            });
            
        } finally {
            connectionLock.writeLock().unlock();
        }
    }
    
    /**
     * Database type enumeration
     */
    public enum DatabaseType {
        ORACLE, SQL_SERVER
    }
    
    /**
     * Connection statistics holder
     */
    public static class ConnectionStatistics {
        public final int totalConnections;
        public final int activeUsers;
        public final int trackedConnections;
        
        public ConnectionStatistics(int totalConnections, int activeUsers, int trackedConnections) {
            this.totalConnections = totalConnections;
            this.activeUsers = activeUsers;
            this.trackedConnections = trackedConnections;
        }
    }
}