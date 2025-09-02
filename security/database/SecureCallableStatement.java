// LINT_TAG Security Database Access Foundation Agent - Secure Callable Statement Wrapper
package com.tiptech.tipqaweb.security.database;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.io.InputStream;
import java.io.Reader;
import java.math.BigDecimal;
import java.net.URL;
import java.sql.*;
import java.util.Calendar;
import java.util.Map;

/**
 * Secure wrapper for CallableStatement with enhanced security monitoring
 */
public class SecureCallableStatement implements CallableStatement {
    
    private static final Logger logger = LogManager.getLogger(SecureCallableStatement.class);
    private static final Logger auditLogger = LogManager.getLogger("SECURITY_AUDIT");
    
    private final CallableStatement wrappedStatement;
    private final String sql;
    private final SecureConnection secureConnection;
    
    public SecureCallableStatement(CallableStatement statement, String sql, SecureConnection connection) {
        this.wrappedStatement = statement;
        this.sql = sql;
        this.secureConnection = connection;
    }
    
    @Override
    public void registerOutParameter(int parameterIndex, int sqlType) throws SQLException {
        wrappedStatement.registerOutParameter(parameterIndex, sqlType);
    }
    
    @Override
    public void registerOutParameter(int parameterIndex, int sqlType, int scale) throws SQLException {
        wrappedStatement.registerOutParameter(parameterIndex, sqlType, scale);
    }
    
    @Override
    public boolean wasNull() throws SQLException {
        return wrappedStatement.wasNull();
    }
    
    @Override
    public String getString(int parameterIndex) throws SQLException {
        return wrappedStatement.getString(parameterIndex);
    }
    
    @Override
    public boolean getBoolean(int parameterIndex) throws SQLException {
        return wrappedStatement.getBoolean(parameterIndex);
    }
    
    @Override
    public byte getByte(int parameterIndex) throws SQLException {
        return wrappedStatement.getByte(parameterIndex);
    }
    
    @Override
    public short getShort(int parameterIndex) throws SQLException {
        return wrappedStatement.getShort(parameterIndex);
    }
    
    @Override
    public int getInt(int parameterIndex) throws SQLException {
        return wrappedStatement.getInt(parameterIndex);
    }
    
    @Override
    public long getLong(int parameterIndex) throws SQLException {
        return wrappedStatement.getLong(parameterIndex);
    }
    
    @Override
    public float getFloat(int parameterIndex) throws SQLException {
        return wrappedStatement.getFloat(parameterIndex);
    }
    
    @Override
    public double getDouble(int parameterIndex) throws SQLException {
        return wrappedStatement.getDouble(parameterIndex);
    }
    
    @Override
    public BigDecimal getBigDecimal(int parameterIndex, int scale) throws SQLException {
        return wrappedStatement.getBigDecimal(parameterIndex, scale);
    }
    
    @Override
    public byte[] getBytes(int parameterIndex) throws SQLException {
        return wrappedStatement.getBytes(parameterIndex);
    }
    
    @Override
    public Date getDate(int parameterIndex) throws SQLException {
        return wrappedStatement.getDate(parameterIndex);
    }
    
    @Override
    public Time getTime(int parameterIndex) throws SQLException {
        return wrappedStatement.getTime(parameterIndex);
    }
    
    @Override
    public Timestamp getTimestamp(int parameterIndex) throws SQLException {
        return wrappedStatement.getTimestamp(parameterIndex);
    }
    
    @Override
    public Object getObject(int parameterIndex) throws SQLException {
        return wrappedStatement.getObject(parameterIndex);
    }
    
    @Override
    public BigDecimal getBigDecimal(int parameterIndex) throws SQLException {
        return wrappedStatement.getBigDecimal(parameterIndex);
    }
    
    @Override
    public Object getObject(int parameterIndex, Map<String, Class<?>> map) throws SQLException {
        return wrappedStatement.getObject(parameterIndex, map);
    }
    
    @Override
    public Ref getRef(int parameterIndex) throws SQLException {
        return wrappedStatement.getRef(parameterIndex);
    }
    
    @Override
    public Blob getBlob(int parameterIndex) throws SQLException {
        return wrappedStatement.getBlob(parameterIndex);
    }
    
    @Override
    public Clob getClob(int parameterIndex) throws SQLException {
        return wrappedStatement.getClob(parameterIndex);
    }
    
    @Override
    public Array getArray(int parameterIndex) throws SQLException {
        return wrappedStatement.getArray(parameterIndex);
    }
    
    @Override
    public Date getDate(int parameterIndex, Calendar cal) throws SQLException {
        return wrappedStatement.getDate(parameterIndex, cal);
    }
    
    @Override
    public Time getTime(int parameterIndex, Calendar cal) throws SQLException {
        return wrappedStatement.getTime(parameterIndex, cal);
    }
    
    @Override
    public Timestamp getTimestamp(int parameterIndex, Calendar cal) throws SQLException {
        return wrappedStatement.getTimestamp(parameterIndex, cal);
    }
    
    @Override
    public void registerOutParameter(int parameterIndex, int sqlType, String typeName) throws SQLException {
        wrappedStatement.registerOutParameter(parameterIndex, sqlType, typeName);
    }
    
    @Override
    public void registerOutParameter(String parameterName, int sqlType) throws SQLException {
        wrappedStatement.registerOutParameter(parameterName, sqlType);
    }
    
    @Override
    public void registerOutParameter(String parameterName, int sqlType, int scale) throws SQLException {
        wrappedStatement.registerOutParameter(parameterName, sqlType, scale);
    }
    
    @Override
    public void registerOutParameter(String parameterName, int sqlType, String typeName) throws SQLException {
        wrappedStatement.registerOutParameter(parameterName, sqlType, typeName);
    }
    
    @Override
    public URL getURL(int parameterIndex) throws SQLException {
        return wrappedStatement.getURL(parameterIndex);
    }
    
    @Override
    public void setURL(String parameterName, URL val) throws SQLException {
        wrappedStatement.setURL(parameterName, val);
    }
    
    @Override
    public void setNull(String parameterName, int sqlType) throws SQLException {
        wrappedStatement.setNull(parameterName, sqlType);
    }
    
    @Override
    public void setBoolean(String parameterName, boolean x) throws SQLException {
        wrappedStatement.setBoolean(parameterName, x);
    }
    
    @Override
    public void setByte(String parameterName, byte x) throws SQLException {
        wrappedStatement.setByte(parameterName, x);
    }
    
    @Override
    public void setShort(String parameterName, short x) throws SQLException {
        wrappedStatement.setShort(parameterName, x);
    }
    
    @Override
    public void setInt(String parameterName, int x) throws SQLException {
        wrappedStatement.setInt(parameterName, x);
    }
    
    @Override
    public void setLong(String parameterName, long x) throws SQLException {
        wrappedStatement.setLong(parameterName, x);
    }
    
    @Override
    public void setFloat(String parameterName, float x) throws SQLException {
        wrappedStatement.setFloat(parameterName, x);
    }
    
    @Override
    public void setDouble(String parameterName, double x) throws SQLException {
        wrappedStatement.setDouble(parameterName, x);
    }
    
    @Override
    public void setBigDecimal(String parameterName, BigDecimal x) throws SQLException {
        wrappedStatement.setBigDecimal(parameterName, x);
    }
    
    @Override
    public void setString(String parameterName, String x) throws SQLException {
        wrappedStatement.setString(parameterName, x);
    }
    
    @Override
    public void setBytes(String parameterName, byte[] x) throws SQLException {
        wrappedStatement.setBytes(parameterName, x);
    }
    
    @Override
    public void setDate(String parameterName, Date x) throws SQLException {
        wrappedStatement.setDate(parameterName, x);
    }
    
    @Override
    public void setTime(String parameterName, Time x) throws SQLException {
        wrappedStatement.setTime(parameterName, x);
    }
    
    @Override
    public void setTimestamp(String parameterName, Timestamp x) throws SQLException {
        wrappedStatement.setTimestamp(parameterName, x);
    }
    
    @Override
    public void setAsciiStream(String parameterName, InputStream x, int length) throws SQLException {
        wrappedStatement.setAsciiStream(parameterName, x, length);
    }
    
    @Override
    public void setBinaryStream(String parameterName, InputStream x, int length) throws SQLException {
        wrappedStatement.setBinaryStream(parameterName, x, length);
    }
    
    @Override
    public void setObject(String parameterName, Object x, int targetSqlType, int scale) throws SQLException {
        wrappedStatement.setObject(parameterName, x, targetSqlType, scale);
    }
    
    @Override
    public void setObject(String parameterName, Object x, int targetSqlType) throws SQLException {
        wrappedStatement.setObject(parameterName, x, targetSqlType);
    }
    
    @Override
    public void setObject(String parameterName, Object x) throws SQLException {
        wrappedStatement.setObject(parameterName, x);
    }
    
    @Override
    public void setCharacterStream(String parameterName, Reader reader, int length) throws SQLException {
        wrappedStatement.setCharacterStream(parameterName, reader, length);
    }
    
    @Override
    public void setDate(String parameterName, Date x, Calendar cal) throws SQLException {
        wrappedStatement.setDate(parameterName, x, cal);
    }
    
    @Override
    public void setTime(String parameterName, Time x, Calendar cal) throws SQLException {
        wrappedStatement.setTime(parameterName, x, cal);
    }
    
    @Override
    public void setTimestamp(String parameterName, Timestamp x, Calendar cal) throws SQLException {
        wrappedStatement.setTimestamp(parameterName, x, cal);
    }
    
    @Override
    public void setNull(String parameterName, int sqlType, String typeName) throws SQLException {
        wrappedStatement.setNull(parameterName, sqlType, typeName);
    }
    
    @Override
    public String getString(String parameterName) throws SQLException {
        return wrappedStatement.getString(parameterName);
    }
    
    @Override
    public boolean getBoolean(String parameterName) throws SQLException {
        return wrappedStatement.getBoolean(parameterName);
    }
    
    @Override
    public byte getByte(String parameterName) throws SQLException {
        return wrappedStatement.getByte(parameterName);
    }
    
    @Override
    public short getShort(String parameterName) throws SQLException {
        return wrappedStatement.getShort(parameterName);
    }
    
    @Override
    public int getInt(String parameterName) throws SQLException {
        return wrappedStatement.getInt(parameterName);
    }
    
    @Override
    public long getLong(String parameterName) throws SQLException {
        return wrappedStatement.getLong(parameterName);
    }
    
    @Override
    public float getFloat(String parameterName) throws SQLException {
        return wrappedStatement.getFloat(parameterName);
    }
    
    @Override
    public double getDouble(String parameterName) throws SQLException {
        return wrappedStatement.getDouble(parameterName);
    }
    
    @Override
    public byte[] getBytes(String parameterName) throws SQLException {
        return wrappedStatement.getBytes(parameterName);
    }
    
    @Override
    public Date getDate(String parameterName) throws SQLException {
        return wrappedStatement.getDate(parameterName);
    }
    
    @Override
    public Time getTime(String parameterName) throws SQLException {
        return wrappedStatement.getTime(parameterName);
    }
    
    @Override
    public Timestamp getTimestamp(String parameterName) throws SQLException {
        return wrappedStatement.getTimestamp(parameterName);
    }
    
    @Override
    public Object getObject(String parameterName) throws SQLException {
        return wrappedStatement.getObject(parameterName);
    }
    
    @Override
    public BigDecimal getBigDecimal(String parameterName) throws SQLException {
        return wrappedStatement.getBigDecimal(parameterName);
    }
    
    @Override
    public Object getObject(String parameterName, Map<String, Class<?>> map) throws SQLException {
        return wrappedStatement.getObject(parameterName, map);
    }
    
    @Override
    public Ref getRef(String parameterName) throws SQLException {
        return wrappedStatement.getRef(parameterName);
    }
    
    @Override
    public Blob getBlob(String parameterName) throws SQLException {
        return wrappedStatement.getBlob(parameterName);
    }
    
    @Override
    public Clob getClob(String parameterName) throws SQLException {
        return wrappedStatement.getClob(parameterName);
    }
    
    @Override
    public Array getArray(String parameterName) throws SQLException {
        return wrappedStatement.getArray(parameterName);
    }
    
    @Override
    public Date getDate(String parameterName, Calendar cal) throws SQLException {
        return wrappedStatement.getDate(parameterName, cal);
    }
    
    @Override
    public Time getTime(String parameterName, Calendar cal) throws SQLException {
        return wrappedStatement.getTime(parameterName, cal);
    }
    
    @Override
    public Timestamp getTimestamp(String parameterName, Calendar cal) throws SQLException {
        return wrappedStatement.getTimestamp(parameterName, cal);
    }
    
    @Override
    public URL getURL(String parameterName) throws SQLException {
        return wrappedStatement.getURL(parameterName);
    }
    
    // Additional methods from newer JDBC versions...
    
    private String sanitizeForLog(String sql) {
        if (sql == null) return "NULL";
        String sanitized = sql.replaceAll("(?i)(password|pwd|secret|key)\\s*=\\s*'[^']*'", "$1='***'");
        return sanitized.length() > 200 ? sanitized.substring(0, 197) + "..." : sanitized;
    }
    
    // PreparedStatement interface methods (inherited)
    
    @Override
    public ResultSet executeQuery() throws SQLException {
        long startTime = System.currentTimeMillis();
        
        auditLogger.info("Executing callable statement - User: {}, Connection: {}, Call: {}", 
                        secureConnection.getUserId(), secureConnection.getConnectionId(), 
                        sanitizeForLog(sql));
        
        try {
            ResultSet result = wrappedStatement.executeQuery();
            long executionTime = System.currentTimeMillis() - startTime;
            
            auditLogger.info("Callable statement executed successfully - User: {}, Execution time: {}ms", 
                           secureConnection.getUserId(), executionTime);
            
            return result;
        } catch (SQLException e) {
            auditLogger.error("Callable statement execution failed - User: {}, Call: {}, Error: {}", 
                            secureConnection.getUserId(), sanitizeForLog(sql), e.getMessage());
            throw e;
        }
    }
    
    @Override
    public int executeUpdate() throws SQLException {
        throw new SQLException("UPDATE operations not allowed on read-only connections");
    }
    
    // Delegate other PreparedStatement methods...
    @Override
    public void setNull(int parameterIndex, int sqlType) throws SQLException {
        wrappedStatement.setNull(parameterIndex, sqlType);
    }
    
    @Override
    public void setBoolean(int parameterIndex, boolean x) throws SQLException {
        wrappedStatement.setBoolean(parameterIndex, x);
    }
    
    @Override
    public void setByte(int parameterIndex, byte x) throws SQLException {
        wrappedStatement.setByte(parameterIndex, x);
    }
    
    @Override
    public void setShort(int parameterIndex, short x) throws SQLException {
        wrappedStatement.setShort(parameterIndex, x);
    }
    
    @Override
    public void setInt(int parameterIndex, int x) throws SQLException {
        wrappedStatement.setInt(parameterIndex, x);
    }
    
    @Override
    public void setLong(int parameterIndex, long x) throws SQLException {
        wrappedStatement.setLong(parameterIndex, x);
    }
    
    @Override
    public void setFloat(int parameterIndex, float x) throws SQLException {
        wrappedStatement.setFloat(parameterIndex, x);
    }
    
    @Override
    public void setDouble(int parameterIndex, double x) throws SQLException {
        wrappedStatement.setDouble(parameterIndex, x);
    }
    
    @Override
    public void setBigDecimal(int parameterIndex, BigDecimal x) throws SQLException {
        wrappedStatement.setBigDecimal(parameterIndex, x);
    }
    
    @Override
    public void setString(int parameterIndex, String x) throws SQLException {
        wrappedStatement.setString(parameterIndex, x);
    }
    
    @Override
    public void setBytes(int parameterIndex, byte[] x) throws SQLException {
        wrappedStatement.setBytes(parameterIndex, x);
    }
    
    @Override
    public void setDate(int parameterIndex, Date x) throws SQLException {
        wrappedStatement.setDate(parameterIndex, x);
    }
    
    @Override
    public void setTime(int parameterIndex, Time x) throws SQLException {
        wrappedStatement.setTime(parameterIndex, x);
    }
    
    @Override
    public void setTimestamp(int parameterIndex, Timestamp x) throws SQLException {
        wrappedStatement.setTimestamp(parameterIndex, x);
    }
    
    @Override
    public void setAsciiStream(int parameterIndex, InputStream x, int length) throws SQLException {
        wrappedStatement.setAsciiStream(parameterIndex, x, length);
    }
    
    @Override
    public void setUnicodeStream(int parameterIndex, InputStream x, int length) throws SQLException {
        wrappedStatement.setUnicodeStream(parameterIndex, x, length);
    }
    
    @Override
    public void setBinaryStream(int parameterIndex, InputStream x, int length) throws SQLException {
        wrappedStatement.setBinaryStream(parameterIndex, x, length);
    }
    
    @Override
    public void clearParameters() throws SQLException {
        wrappedStatement.clearParameters();
    }
    
    @Override
    public void setObject(int parameterIndex, Object x, int targetSqlType) throws SQLException {
        wrappedStatement.setObject(parameterIndex, x, targetSqlType);
    }
    
    @Override
    public void setObject(int parameterIndex, Object x) throws SQLException {
        wrappedStatement.setObject(parameterIndex, x);
    }
    
    @Override
    public boolean execute() throws SQLException {
        return wrappedStatement.execute();
    }
    
    @Override
    public void addBatch() throws SQLException {
        wrappedStatement.addBatch();
    }
    
    @Override
    public void setCharacterStream(int parameterIndex, Reader reader, int length) throws SQLException {
        wrappedStatement.setCharacterStream(parameterIndex, reader, length);
    }
    
    @Override
    public void setRef(int parameterIndex, Ref x) throws SQLException {
        wrappedStatement.setRef(parameterIndex, x);
    }
    
    @Override
    public void setBlob(int parameterIndex, Blob x) throws SQLException {
        wrappedStatement.setBlob(parameterIndex, x);
    }
    
    @Override
    public void setClob(int parameterIndex, Clob x) throws SQLException {
        wrappedStatement.setClob(parameterIndex, x);
    }
    
    @Override
    public void setArray(int parameterIndex, Array x) throws SQLException {
        wrappedStatement.setArray(parameterIndex, x);
    }
    
    @Override
    public ResultSetMetaData getMetaData() throws SQLException {
        return wrappedStatement.getMetaData();
    }
    
    @Override
    public void setDate(int parameterIndex, Date x, Calendar cal) throws SQLException {
        wrappedStatement.setDate(parameterIndex, x, cal);
    }
    
    @Override
    public void setTime(int parameterIndex, Time x, Calendar cal) throws SQLException {
        wrappedStatement.setTime(parameterIndex, x, cal);
    }
    
    @Override
    public void setTimestamp(int parameterIndex, Timestamp x, Calendar cal) throws SQLException {
        wrappedStatement.setTimestamp(parameterIndex, x, cal);
    }
    
    @Override
    public void setNull(int parameterIndex, int sqlType, String typeName) throws SQLException {
        wrappedStatement.setNull(parameterIndex, sqlType, typeName);
    }
    
    @Override
    public void setURL(int parameterIndex, URL x) throws SQLException {
        wrappedStatement.setURL(parameterIndex, x);
    }
    
    @Override
    public ParameterMetaData getParameterMetaData() throws SQLException {
        return wrappedStatement.getParameterMetaData();
    }
    
    // Additional newer methods would be implemented here...
    
    // Statement interface methods (delegated)
    
    @Override
    public ResultSet executeQuery(String sql) throws SQLException {
        throw new SQLException("Use parameterized callable statements only");
    }
    
    @Override
    public int executeUpdate(String sql) throws SQLException {
        throw new SQLException("UPDATE operations not allowed on read-only connections");
    }
    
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
        throw new SQLException("Use parameterized callable statements only");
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
        throw new SQLException("Use parameterized callable statements only");
    }
    
    @Override
    public boolean execute(String sql, int[] columnIndexes) throws SQLException {
        throw new SQLException("Use parameterized callable statements only");
    }
    
    @Override
    public boolean execute(String sql, String[] columnNames) throws SQLException {
        throw new SQLException("Use parameterized callable statements only");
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
    
    // Additional JDBC 4.0+ methods would be implemented here...
    
    @Override
    public void setRowId(int parameterIndex, RowId x) throws SQLException {
        wrappedStatement.setRowId(parameterIndex, x);
    }
    
    @Override
    public void setNString(int parameterIndex, String value) throws SQLException {
        wrappedStatement.setNString(parameterIndex, value);
    }
    
    @Override
    public void setNCharacterStream(int parameterIndex, Reader value, long length) throws SQLException {
        wrappedStatement.setNCharacterStream(parameterIndex, value, length);
    }
    
    @Override
    public void setNClob(int parameterIndex, NClob value) throws SQLException {
        wrappedStatement.setNClob(parameterIndex, value);
    }
    
    @Override
    public void setClob(int parameterIndex, Reader reader, long length) throws SQLException {
        wrappedStatement.setClob(parameterIndex, reader, length);
    }
    
    @Override
    public void setBlob(int parameterIndex, InputStream inputStream, long length) throws SQLException {
        wrappedStatement.setBlob(parameterIndex, inputStream, length);
    }
    
    @Override
    public void setNClob(int parameterIndex, Reader reader, long length) throws SQLException {
        wrappedStatement.setNClob(parameterIndex, reader, length);
    }
    
    @Override
    public void setSQLXML(int parameterIndex, SQLXML xmlObject) throws SQLException {
        wrappedStatement.setSQLXML(parameterIndex, xmlObject);
    }
    
    @Override
    public void setObject(int parameterIndex, Object x, int targetSqlType, int scaleOrLength) throws SQLException {
        wrappedStatement.setObject(parameterIndex, x, targetSqlType, scaleOrLength);
    }
    
    @Override
    public void setAsciiStream(int parameterIndex, InputStream x, long length) throws SQLException {
        wrappedStatement.setAsciiStream(parameterIndex, x, length);
    }
    
    @Override
    public void setBinaryStream(int parameterIndex, InputStream x, long length) throws SQLException {
        wrappedStatement.setBinaryStream(parameterIndex, x, length);
    }
    
    @Override
    public void setCharacterStream(int parameterIndex, Reader reader, long length) throws SQLException {
        wrappedStatement.setCharacterStream(parameterIndex, reader, length);
    }
    
    @Override
    public void setAsciiStream(int parameterIndex, InputStream x) throws SQLException {
        wrappedStatement.setAsciiStream(parameterIndex, x);
    }
    
    @Override
    public void setBinaryStream(int parameterIndex, InputStream x) throws SQLException {
        wrappedStatement.setBinaryStream(parameterIndex, x);
    }
    
    @Override
    public void setCharacterStream(int parameterIndex, Reader reader) throws SQLException {
        wrappedStatement.setCharacterStream(parameterIndex, reader);
    }
    
    @Override
    public void setNCharacterStream(int parameterIndex, Reader value) throws SQLException {
        wrappedStatement.setNCharacterStream(parameterIndex, value);
    }
    
    @Override
    public void setClob(int parameterIndex, Reader reader) throws SQLException {
        wrappedStatement.setClob(parameterIndex, reader);
    }
    
    @Override
    public void setBlob(int parameterIndex, InputStream inputStream) throws SQLException {
        wrappedStatement.setBlob(parameterIndex, inputStream);
    }
    
    @Override
    public void setNClob(int parameterIndex, Reader reader) throws SQLException {
        wrappedStatement.setNClob(parameterIndex, reader);
    }
}