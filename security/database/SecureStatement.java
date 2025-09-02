// LINT_TAG Security Database Access Foundation Agent - Secure Statement Wrapper
package com.tiptech.tipqaweb.security.database;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.sql.*;

/**
 * Secure wrapper for Statement with enhanced security monitoring
 */
public class SecureStatement implements Statement {
    
    private static final Logger logger = LogManager.getLogger(SecureStatement.class);
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    
    private final Statement wrappedStatement;
    private final SecureConnection secureConnection;
    
    public SecureStatement(Statement statement, SecureConnection connection) {
        this.wrappedStatement = statement;
        this.secureConnection = connection;
    }
    
    @Override
    public ResultSet executeQuery(String sql) throws SQLException {
        long startTime = System.currentTimeMillis();
        
        // Validate SQL query
        validateQuery(sql);
        
        auditLogger.info("Executing statement query - User: {}, Connection: {}, SQL: {}", 
                        secureConnection.getUserId(), secureConnection.getConnectionId(), 
                        sanitizeForLog(sql));
        
        try {
            ResultSet result = wrappedStatement.executeQuery(sql);
            long executionTime = System.currentTimeMillis() - startTime;
            
            auditLogger.info("Statement query executed successfully - User: {}, Execution time: {}ms", 
                           secureConnection.getUserId(), executionTime);
            
            return result;
        } catch (SQLException e) {
            auditLogger.error("Statement query execution failed - User: {}, SQL: {}, Error: {}", 
                            secureConnection.getUserId(), sanitizeForLog(sql), e.getMessage());
            throw e;
        }
    }
    
    @Override
    public int executeUpdate(String sql) throws SQLException {
        throw new SQLException("UPDATE operations not allowed on read-only connections");
    }
    
    private void validateQuery(String sql) throws SQLException {
        if (sql == null || sql.trim().isEmpty()) {
            throw new SQLException("Empty or null SQL query not allowed");
        }
        
        String upperQuery = sql.trim().toUpperCase();
        if (!upperQuery.startsWith("SELECT") && !upperQuery.startsWith("WITH")) {
            auditLogger.error("Non-SELECT query attempted - User: {}, Query: {}", 
                             secureConnection.getUserId(), sanitizeForLog(sql));
            throw new SQLException("Only SELECT queries are allowed on read-only connections");
        }
    }
    
    private String sanitizeForLog(String sql) {
        if (sql == null) return "NULL";
        String sanitized = sql.replaceAll("(?i)(password|pwd|secret|key)\\s*=\\s*'[^']*'", "$1='***'");
        return sanitized.length() > 200 ? sanitized.substring(0, 197) + "..." : sanitized;
    }
    
    // Delegate all other methods to wrapped statement
    
    @Override
    public void close() throws SQLException {
        wrappedStatement.close();
    }
    
    @Override
    public int getMaxFieldSize() throws SQLException {
        return wrappedStatement.getMaxFieldSize();
    }
    
    @Override
    public void setMaxFieldSize(int max) throws SQLException {
        wrappedStatement.setMaxFieldSize(max);
    }
    
    @Override
    public int getMaxRows() throws SQLException {
        return wrappedStatement.getMaxRows();
    }
    
    @Override
    public void setMaxRows(int max) throws SQLException {
        wrappedStatement.setMaxRows(max);
    }
    
    @Override
    public void setEscapeProcessing(boolean enable) throws SQLException {
        wrappedStatement.setEscapeProcessing(enable);
    }
    
    @Override
    public int getQueryTimeout() throws SQLException {
        return wrappedStatement.getQueryTimeout();
    }
    
    @Override
    public void setQueryTimeout(int seconds) throws SQLException {
        wrappedStatement.setQueryTimeout(seconds);
    }
    
    @Override
    public void cancel() throws SQLException {
        wrappedStatement.cancel();
    }
    
    @Override
    public SQLWarning getWarnings() throws SQLException {
        return wrappedStatement.getWarnings();
    }
    
    @Override
    public void clearWarnings() throws SQLException {
        wrappedStatement.clearWarnings();
    }
    
    @Override
    public void setCursorName(String name) throws SQLException {
        wrappedStatement.setCursorName(name);
    }
    
    @Override
    public boolean execute(String sql) throws SQLException {
        validateQuery(sql);
        return wrappedStatement.execute(sql);
    }
    
    @Override
    public ResultSet getResultSet() throws SQLException {
        return wrappedStatement.getResultSet();
    }
    
    @Override
    public int getUpdateCount() throws SQLException {
        return wrappedStatement.getUpdateCount();
    }
    
    @Override
    public boolean getMoreResults() throws SQLException {
        return wrappedStatement.getMoreResults();
    }
    
    @Override
    public void setFetchDirection(int direction) throws SQLException {
        wrappedStatement.setFetchDirection(direction);
    }
    
    @Override
    public int getFetchDirection() throws SQLException {
        return wrappedStatement.getFetchDirection();
    }
    
    @Override
    public void setFetchSize(int rows) throws SQLException {
        wrappedStatement.setFetchSize(rows);
    }
    
    @Override
    public int getFetchSize() throws SQLException {
        return wrappedStatement.getFetchSize();
    }
    
    @Override
    public int getResultSetConcurrency() throws SQLException {
        return wrappedStatement.getResultSetConcurrency();
    }
    
    @Override
    public int getResultSetType() throws SQLException {
        return wrappedStatement.getResultSetType();
    }
    
    @Override
    public void addBatch(String sql) throws SQLException {
        validateQuery(sql);
        wrappedStatement.addBatch(sql);
    }
    
    @Override
    public void clearBatch() throws SQLException {
        wrappedStatement.clearBatch();
    }
    
    @Override
    public int[] executeBatch() throws SQLException {
        return wrappedStatement.executeBatch();
    }
    
    @Override
    public Connection getConnection() throws SQLException {
        return secureConnection;
    }
    
    @Override
    public boolean getMoreResults(int current) throws SQLException {
        return wrappedStatement.getMoreResults(current);
    }
    
    @Override
    public ResultSet getGeneratedKeys() throws SQLException {
        return wrappedStatement.getGeneratedKeys();
    }
    
    @Override
    public int executeUpdate(String sql, int autoGeneratedKeys) throws SQLException {
        throw new SQLException("UPDATE operations not allowed on read-only connections");
    }
    
    @Override
    public int executeUpdate(String sql, int[] columnIndexes) throws SQLException {
        throw new SQLException("UPDATE operations not allowed on read-only connections");
    }
    
    @Override
    public int executeUpdate(String sql, String[] columnNames) throws SQLException {
        throw new SQLException("UPDATE operations not allowed on read-only connections");
    }
    
    @Override
    public boolean execute(String sql, int autoGeneratedKeys) throws SQLException {
        validateQuery(sql);
        return wrappedStatement.execute(sql, autoGeneratedKeys);
    }
    
    @Override
    public boolean execute(String sql, int[] columnIndexes) throws SQLException {
        validateQuery(sql);
        return wrappedStatement.execute(sql, columnIndexes);
    }
    
    @Override
    public boolean execute(String sql, String[] columnNames) throws SQLException {
        validateQuery(sql);
        return wrappedStatement.execute(sql, columnNames);
    }
    
    @Override
    public int getResultSetHoldability() throws SQLException {
        return wrappedStatement.getResultSetHoldability();
    }
    
    @Override
    public boolean isClosed() throws SQLException {
        return wrappedStatement.isClosed();
    }
    
    @Override
    public void setPoolable(boolean poolable) throws SQLException {
        wrappedStatement.setPoolable(poolable);
    }
    
    @Override
    public boolean isPoolable() throws SQLException {
        return wrappedStatement.isPoolable();
    }
    
    @Override
    public void closeOnCompletion() throws SQLException {
        wrappedStatement.closeOnCompletion();
    }
    
    @Override
    public boolean isCloseOnCompletion() throws SQLException {
        return wrappedStatement.isCloseOnCompletion();
    }
    
    @Override
    public <T> T unwrap(Class<T> iface) throws SQLException {
        return wrappedStatement.unwrap(iface);
    }
    
    @Override
    public boolean isWrapperFor(Class<?> iface) throws SQLException {
        return wrappedStatement.isWrapperFor(iface);
    }
}