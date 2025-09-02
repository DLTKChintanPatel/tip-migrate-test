// LINT_TAG Security Database Access Foundation Agent - Secure Connection Wrapper
package com.tiptech.tipqaweb.security.database;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.sql.*;
import java.util.Map;
import java.util.Properties;
import java.util.concurrent.Executor;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Secure wrapper for database connections with enhanced security features:
 * - Read-only enforcement with query validation
 * - SQL injection prevention through query analysis
 * - Audit logging for all database operations
 * - Connection usage monitoring and rate limiting
 * - Automatic connection cleanup and resource management
 */
public class SecureConnection implements Connection {
    
    private static final Logger logger = LogManager.getLogger(SecureConnection.class);
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    
    private final Connection wrappedConnection;
    private final String connectionId;
    private final String userId;
    private final String purpose;
    private final SecureDatabaseConnectionManager connectionManager;
    
    private final AtomicBoolean isClosed = new AtomicBoolean(false);
    private final AtomicLong queryCount = new AtomicLong(0);
    private final long creationTime;
    
    // SQL injection patterns to detect
    private static final String[] DANGEROUS_PATTERNS = {
        "(?i)\\b(DROP|DELETE|UPDATE|INSERT|ALTER|CREATE|TRUNCATE)\\b",
        "(?i)\\b(EXEC|EXECUTE|SP_)\\b",
        "(?i)(--|#|/\\*)",
        "(?i)\\b(UNION|OR|AND)\\s+\\d+\\s*=\\s*\\d+",
        "(?i)\\b(WAITFOR|DELAY)\\b"
    };
    
    /**
     * Create a new secure connection wrapper
     */
    public SecureConnection(Connection connection, String connectionId, String userId, 
                           String purpose, SecureDatabaseConnectionManager connectionManager) {
        this.wrappedConnection = connection;
        this.connectionId = connectionId;
        this.userId = userId;
        this.purpose = purpose;
        this.connectionManager = connectionManager;
        this.creationTime = System.currentTimeMillis();
        
        logger.debug("Secure connection created - ID: {}, User: {}, Purpose: {}", 
                    connectionId, userId, purpose);
    }
    
    @Override
    public PreparedStatement prepareStatement(String sql) throws SQLException {
        validateConnection();
        validateQuery(sql);
        
        auditLogger.info("Preparing statement - User: {}, Connection: {}, Query: {}", 
                        userId, connectionId, sanitizeForLog(sql));
        
        PreparedStatement stmt = wrappedConnection.prepareStatement(sql);
        queryCount.incrementAndGet();
        
        return new SecurePreparedStatement(stmt, sql, this);
    }
    
    @Override
    public PreparedStatement prepareStatement(String sql, int resultSetType, int resultSetConcurrency) throws SQLException {
        validateConnection();
        validateQuery(sql);
        
        auditLogger.info("Preparing statement with options - User: {}, Connection: {}, Query: {}", 
                        userId, connectionId, sanitizeForLog(sql));
        
        PreparedStatement stmt = wrappedConnection.prepareStatement(sql, resultSetType, resultSetConcurrency);
        queryCount.incrementAndGet();
        
        return new SecurePreparedStatement(stmt, sql, this);
    }
    
    @Override
    public Statement createStatement() throws SQLException {
        validateConnection();
        
        auditLogger.info("Creating statement - User: {}, Connection: {}", userId, connectionId);
        
        Statement stmt = wrappedConnection.createStatement();
        return new SecureStatement(stmt, this);
    }
    
    @Override
    public Statement createStatement(int resultSetType, int resultSetConcurrency) throws SQLException {
        validateConnection();
        
        auditLogger.info("Creating statement with options - User: {}, Connection: {}", userId, connectionId);
        
        Statement stmt = wrappedConnection.createStatement(resultSetType, resultSetConcurrency);
        return new SecureStatement(stmt, this);
    }
    
    @Override
    public CallableStatement prepareCall(String sql) throws SQLException {
        validateConnection();
        validateStoredProcedureCall(sql);
        
        auditLogger.info("Preparing callable statement - User: {}, Connection: {}, Call: {}", 
                        userId, connectionId, sanitizeForLog(sql));
        
        CallableStatement stmt = wrappedConnection.prepareCall(sql);
        queryCount.incrementAndGet();
        
        return new SecureCallableStatement(stmt, sql, this);
    }
    
    @Override
    public void close() throws SQLException {
        if (isClosed.compareAndSet(false, true)) {
            logger.info("Closing secure connection - ID: {}, User: {}, Queries executed: {}", 
                       connectionId, userId, queryCount.get());
            
            try {
                wrappedConnection.close();
                connectionManager.releaseConnection(connectionId, userId);
                
                auditLogger.info("Connection closed - User: {}, ID: {}, Duration: {}ms, Queries: {}", 
                                userId, connectionId, 
                                System.currentTimeMillis() - creationTime, 
                                queryCount.get());
            } catch (SQLException e) {
                auditLogger.error("Error closing connection - ID: {}, User: {} - {}", 
                                 connectionId, userId, e.getMessage());
                throw e;
            }
        }
    }
    
    /**
     * Validate that the connection is still open and usable
     */
    private void validateConnection() throws SQLException {
        if (isClosed.get()) {
            throw new SQLException("Connection is closed - ID: " + connectionId);
        }
        
        if (wrappedConnection.isClosed()) {
            isClosed.set(true);
            throw new SQLException("Underlying connection is closed - ID: " + connectionId);
        }
    }
    
    /**
     * Validate SQL query for security threats
     */
    private void validateQuery(String sql) throws SQLException {
        if (sql == null || sql.trim().isEmpty()) {
            throw new SQLException("Empty or null SQL query not allowed");
        }
        
        // Check for dangerous SQL patterns
        for (String pattern : DANGEROUS_PATTERNS) {
            if (sql.matches(".*" + pattern + ".*")) {
                auditLogger.error("Dangerous SQL pattern detected - User: {}, Pattern: {}, Query: {}", 
                                 userId, pattern, sanitizeForLog(sql));
                throw new SQLException("SQL query contains potentially dangerous operations");
            }
        }
        
        // Ensure read-only operations
        String upperQuery = sql.trim().toUpperCase();
        if (!upperQuery.startsWith("SELECT") && 
            !upperQuery.startsWith("WITH") && 
            !upperQuery.startsWith("SHOW") &&
            !upperQuery.startsWith("DESCRIBE") &&
            !upperQuery.startsWith("EXPLAIN")) {
            
            auditLogger.error("Non-SELECT query attempted - User: {}, Query: {}", 
                             userId, sanitizeForLog(sql));
            throw new SQLException("Only SELECT queries are allowed on read-only connections");
        }
        
        logger.debug("Query validated successfully - User: {}, Connection: {}", userId, connectionId);
    }
    
    /**
     * Validate stored procedure calls
     */
    private void validateStoredProcedureCall(String sql) throws SQLException {
        validateQuery(sql);
        
        // Additional validation for stored procedure calls
        String upperQuery = sql.trim().toUpperCase();
        if (!upperQuery.startsWith("{CALL") && !upperQuery.startsWith("CALL")) {
            throw new SQLException("Invalid stored procedure call format");
        }
        
        logger.debug("Stored procedure call validated - User: {}, Connection: {}", userId, connectionId);
    }
    
    /**
     * Sanitize SQL for logging (remove sensitive data)
     */
    private String sanitizeForLog(String sql) {
        if (sql == null) return "NULL";
        
        // Remove potential sensitive data patterns
        String sanitized = sql.replaceAll("(?i)(password|pwd|secret|key)\\s*=\\s*'[^']*'", "$1='***'");
        sanitized = sanitized.replaceAll("(?i)(password|pwd|secret|key)\\s*=\\s*\"[^\"]*\"", "$1=\"***\"");
        
        // Limit length for logging
        if (sanitized.length() > 500) {
            sanitized = sanitized.substring(0, 497) + "...";
        }
        
        return sanitized;
    }
    
    // Getter methods for secure components
    public String getConnectionId() { return connectionId; }
    public String getUserId() { return userId; }
    public String getPurpose() { return purpose; }
    public long getQueryCount() { return queryCount.get(); }
    public long getCreationTime() { return creationTime; }
    
    // Delegate all other Connection methods to the wrapped connection
    // with appropriate security checks
    
    @Override
    public boolean getAutoCommit() throws SQLException {
        validateConnection();
        return wrappedConnection.getAutoCommit();
    }
    
    @Override
    public void setAutoCommit(boolean autoCommit) throws SQLException {
        validateConnection();
        // Prevent enabling autoCommit for better transaction control
        if (autoCommit) {
            auditLogger.warn("Attempt to enable autoCommit blocked - User: {}, Connection: {}", 
                           userId, connectionId);
            throw new SQLException("AutoCommit cannot be enabled on secure connections");
        }
        wrappedConnection.setAutoCommit(autoCommit);
    }
    
    @Override
    public void commit() throws SQLException {
        validateConnection();
        auditLogger.info("Transaction commit - User: {}, Connection: {}", userId, connectionId);
        wrappedConnection.commit();
    }
    
    @Override
    public void rollback() throws SQLException {
        validateConnection();
        auditLogger.info("Transaction rollback - User: {}, Connection: {}", userId, connectionId);
        wrappedConnection.rollback();
    }
    
    @Override
    public boolean isClosed() throws SQLException {
        return isClosed.get() || wrappedConnection.isClosed();
    }
    
    @Override
    public boolean isReadOnly() throws SQLException {
        return wrappedConnection.isReadOnly();
    }
    
    @Override
    public void setReadOnly(boolean readOnly) throws SQLException {
        validateConnection();
        if (!readOnly) {
            auditLogger.error("Attempt to disable read-only mode - User: {}, Connection: {}", 
                             userId, connectionId);
            throw new SQLException("Cannot disable read-only mode on secure connections");
        }
        wrappedConnection.setReadOnly(readOnly);
    }
    
    @Override
    public String getCatalog() throws SQLException {
        validateConnection();
        return wrappedConnection.getCatalog();
    }
    
    @Override
    public void setCatalog(String catalog) throws SQLException {
        validateConnection();
        auditLogger.info("Catalog change - User: {}, Connection: {}, Catalog: {}", 
                        userId, connectionId, catalog);
        wrappedConnection.setCatalog(catalog);
    }
    
    @Override
    public int getTransactionIsolation() throws SQLException {
        validateConnection();
        return wrappedConnection.getTransactionIsolation();
    }
    
    @Override
    public void setTransactionIsolation(int level) throws SQLException {
        validateConnection();
        auditLogger.info("Transaction isolation change - User: {}, Connection: {}, Level: {}", 
                        userId, connectionId, level);
        wrappedConnection.setTransactionIsolation(level);
    }
    
    @Override
    public SQLWarning getWarnings() throws SQLException {
        validateConnection();
        return wrappedConnection.getWarnings();
    }
    
    @Override
    public void clearWarnings() throws SQLException {
        validateConnection();
        wrappedConnection.clearWarnings();
    }
    
    @Override
    public DatabaseMetaData getMetaData() throws SQLException {
        validateConnection();
        return wrappedConnection.getMetaData();
    }
    
    @Override
    public Map<String, Class<?>> getTypeMap() throws SQLException {
        validateConnection();
        return wrappedConnection.getTypeMap();
    }
    
    @Override
    public void setTypeMap(Map<String, Class<?>> map) throws SQLException {
        validateConnection();
        wrappedConnection.setTypeMap(map);
    }
    
    @Override
    public int getHoldability() throws SQLException {
        validateConnection();
        return wrappedConnection.getHoldability();
    }
    
    @Override
    public void setHoldability(int holdability) throws SQLException {
        validateConnection();
        wrappedConnection.setHoldability(holdability);
    }
    
    @Override
    public Savepoint setSavepoint() throws SQLException {
        validateConnection();
        auditLogger.info("Savepoint created - User: {}, Connection: {}", userId, connectionId);
        return wrappedConnection.setSavepoint();
    }
    
    @Override
    public Savepoint setSavepoint(String name) throws SQLException {
        validateConnection();
        auditLogger.info("Named savepoint created - User: {}, Connection: {}, Name: {}", 
                        userId, connectionId, name);
        return wrappedConnection.setSavepoint(name);
    }
    
    @Override
    public void rollback(Savepoint savepoint) throws SQLException {
        validateConnection();
        auditLogger.info("Rollback to savepoint - User: {}, Connection: {}", userId, connectionId);
        wrappedConnection.rollback(savepoint);
    }
    
    @Override
    public void releaseSavepoint(Savepoint savepoint) throws SQLException {
        validateConnection();
        wrappedConnection.releaseSavepoint(savepoint);
    }
    
    @Override
    public Clob createClob() throws SQLException {
        validateConnection();
        return wrappedConnection.createClob();
    }
    
    @Override
    public Blob createBlob() throws SQLException {
        validateConnection();
        return wrappedConnection.createBlob();
    }
    
    @Override
    public NClob createNClob() throws SQLException {
        validateConnection();
        return wrappedConnection.createNClob();
    }
    
    @Override
    public SQLXML createSQLXML() throws SQLException {
        validateConnection();
        return wrappedConnection.createSQLXML();
    }
    
    @Override
    public boolean isValid(int timeout) throws SQLException {
        return !isClosed.get() && wrappedConnection.isValid(timeout);
    }
    
    @Override
    public void setClientInfo(String name, String value) throws SQLClientInfoException {
        try {
            validateConnection();
            auditLogger.info("Client info set - User: {}, Connection: {}, Name: {}", 
                           userId, connectionId, name);
            wrappedConnection.setClientInfo(name, value);
        } catch (SQLException e) {
            throw new SQLClientInfoException("Connection validation failed", null, e);
        }
    }
    
    @Override
    public void setClientInfo(Properties properties) throws SQLClientInfoException {
        try {
            validateConnection();
            auditLogger.info("Client info properties set - User: {}, Connection: {}", 
                           userId, connectionId);
            wrappedConnection.setClientInfo(properties);
        } catch (SQLException e) {
            throw new SQLClientInfoException("Connection validation failed", null, e);
        }
    }
    
    @Override
    public String getClientInfo(String name) throws SQLException {
        validateConnection();
        return wrappedConnection.getClientInfo(name);
    }
    
    @Override
    public Properties getClientInfo() throws SQLException {
        validateConnection();
        return wrappedConnection.getClientInfo();
    }
    
    @Override
    public Array createArrayOf(String typeName, Object[] elements) throws SQLException {
        validateConnection();
        return wrappedConnection.createArrayOf(typeName, elements);
    }
    
    @Override
    public Struct createStruct(String typeName, Object[] attributes) throws SQLException {
        validateConnection();
        return wrappedConnection.createStruct(typeName, attributes);
    }
    
    @Override
    public String getSchema() throws SQLException {
        validateConnection();
        return wrappedConnection.getSchema();
    }
    
    @Override
    public void setSchema(String schema) throws SQLException {
        validateConnection();
        auditLogger.info("Schema change - User: {}, Connection: {}, Schema: {}", 
                        userId, connectionId, schema);
        wrappedConnection.setSchema(schema);
    }
    
    @Override
    public void abort(Executor executor) throws SQLException {
        auditLogger.warn("Connection abort called - User: {}, Connection: {}", userId, connectionId);
        isClosed.set(true);
        wrappedConnection.abort(executor);
    }
    
    @Override
    public void setNetworkTimeout(Executor executor, int milliseconds) throws SQLException {
        validateConnection();
        auditLogger.info("Network timeout set - User: {}, Connection: {}, Timeout: {}ms", 
                        userId, connectionId, milliseconds);
        wrappedConnection.setNetworkTimeout(executor, milliseconds);
    }
    
    @Override
    public int getNetworkTimeout() throws SQLException {
        validateConnection();
        return wrappedConnection.getNetworkTimeout();
    }
    
    @Override
    public <T> T unwrap(Class<T> iface) throws SQLException {
        validateConnection();
        return wrappedConnection.unwrap(iface);
    }
    
    @Override
    public boolean isWrapperFor(Class<?> iface) throws SQLException {
        return wrappedConnection.isWrapperFor(iface);
    }
    
    // Additional methods for newer JDBC versions would be implemented here
    
    @Override
    public PreparedStatement prepareStatement(String sql, int resultSetType, 
                                            int resultSetConcurrency, int resultSetHoldability) throws SQLException {
        validateConnection();
        validateQuery(sql);
        
        auditLogger.info("Preparing statement with full options - User: {}, Connection: {}, Query: {}", 
                        userId, connectionId, sanitizeForLog(sql));
        
        PreparedStatement stmt = wrappedConnection.prepareStatement(sql, resultSetType, resultSetConcurrency, resultSetHoldability);
        queryCount.incrementAndGet();
        
        return new SecurePreparedStatement(stmt, sql, this);
    }
    
    @Override
    public PreparedStatement prepareStatement(String sql, int autoGeneratedKeys) throws SQLException {
        validateConnection();
        validateQuery(sql);
        
        auditLogger.info("Preparing statement with auto-generated keys - User: {}, Connection: {}, Query: {}", 
                        userId, connectionId, sanitizeForLog(sql));
        
        PreparedStatement stmt = wrappedConnection.prepareStatement(sql, autoGeneratedKeys);
        queryCount.incrementAndGet();
        
        return new SecurePreparedStatement(stmt, sql, this);
    }
    
    @Override
    public PreparedStatement prepareStatement(String sql, int[] columnIndexes) throws SQLException {
        validateConnection();
        validateQuery(sql);
        
        auditLogger.info("Preparing statement with column indexes - User: {}, Connection: {}, Query: {}", 
                        userId, connectionId, sanitizeForLog(sql));
        
        PreparedStatement stmt = wrappedConnection.prepareStatement(sql, columnIndexes);
        queryCount.incrementAndGet();
        
        return new SecurePreparedStatement(stmt, sql, this);
    }
    
    @Override
    public PreparedStatement prepareStatement(String sql, String[] columnNames) throws SQLException {
        validateConnection();
        validateQuery(sql);
        
        auditLogger.info("Preparing statement with column names - User: {}, Connection: {}, Query: {}", 
                        userId, connectionId, sanitizeForLog(sql));
        
        PreparedStatement stmt = wrappedConnection.prepareStatement(sql, columnNames);
        queryCount.incrementAndGet();
        
        return new SecurePreparedStatement(stmt, sql, this);
    }
    
    @Override
    public Statement createStatement(int resultSetType, int resultSetConcurrency, 
                                   int resultSetHoldability) throws SQLException {
        validateConnection();
        
        auditLogger.info("Creating statement with full options - User: {}, Connection: {}", userId, connectionId);
        
        Statement stmt = wrappedConnection.createStatement(resultSetType, resultSetConcurrency, resultSetHoldability);
        return new SecureStatement(stmt, this);
    }
    
    @Override
    public CallableStatement prepareCall(String sql, int resultSetType, int resultSetConcurrency) throws SQLException {
        validateConnection();
        validateStoredProcedureCall(sql);
        
        auditLogger.info("Preparing callable statement with options - User: {}, Connection: {}, Call: {}", 
                        userId, connectionId, sanitizeForLog(sql));
        
        CallableStatement stmt = wrappedConnection.prepareCall(sql, resultSetType, resultSetConcurrency);
        queryCount.incrementAndGet();
        
        return new SecureCallableStatement(stmt, sql, this);
    }
    
    @Override
    public CallableStatement prepareCall(String sql, int resultSetType, int resultSetConcurrency, 
                                       int resultSetHoldability) throws SQLException {
        validateConnection();
        validateStoredProcedureCall(sql);
        
        auditLogger.info("Preparing callable statement with full options - User: {}, Connection: {}, Call: {}", 
                        userId, connectionId, sanitizeForLog(sql));
        
        CallableStatement stmt = wrappedConnection.prepareCall(sql, resultSetType, resultSetConcurrency, resultSetHoldability);
        queryCount.incrementAndGet();
        
        return new SecureCallableStatement(stmt, sql, this);
    }
    
    @Override
    public String nativeSQL(String sql) throws SQLException {
        validateConnection();
        return wrappedConnection.nativeSQL(sql);
    }
}