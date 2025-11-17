package com.tiptech.dela.config;

import org.sqlite.SQLiteConfig;
import org.sqlite.SQLiteDataSource;

import javax.sql.DataSource;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.SQLException;
import java.sql.SQLFeatureNotSupportedException;
import java.util.logging.Logger;

/**
 * Custom SQLite DataSource that enables extension loading on every connection
 *
 * This wrapper ensures that SQLite extensions can be loaded via load_extension()
 * on each connection obtained from the pool.
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaSQLiteDataSource implements DataSource {

    private final SQLiteDataSource delegate;

    public DelaSQLiteDataSource() {
        SQLiteConfig config = new SQLiteConfig();
        config.enableLoadExtension(true);
        config.setJournalMode(SQLiteConfig.JournalMode.WAL);
        config.setBusyTimeout(10000);

        this.delegate = new SQLiteDataSource(config);

        System.out.println("========================================");
        System.out.println("DelaSQLiteDataSource initialized");
        System.out.println("Extension loading: ENABLED");
        System.out.println("Journal mode: WAL");
        System.out.println("Busy timeout: 10000ms");
        System.out.println("========================================");
    }

    public void setUrl(String url) {
        // Extract just the database path from the JDBC URL
        // URL format: jdbc:sqlite:path?params
        String dbPath = url.replace("jdbc:sqlite:", "").split("\\?")[0];
        delegate.setUrl("jdbc:sqlite:" + dbPath);
        System.out.println("Database path set to: " + dbPath);
    }

    @Override
    public Connection getConnection() throws SQLException {
        Connection conn = delegate.getConnection();
        System.out.println("New connection obtained with extension loading enabled");
        return conn;
    }

    @Override
    public Connection getConnection(String username, String password) throws SQLException {
        return delegate.getConnection(username, password);
    }

    @Override
    public PrintWriter getLogWriter() throws SQLException {
        return delegate.getLogWriter();
    }

    @Override
    public void setLogWriter(PrintWriter out) throws SQLException {
        delegate.setLogWriter(out);
    }

    @Override
    public void setLoginTimeout(int seconds) throws SQLException {
        delegate.setLoginTimeout(seconds);
    }

    @Override
    public int getLoginTimeout() throws SQLException {
        return delegate.getLoginTimeout();
    }

    @Override
    public Logger getParentLogger() throws SQLFeatureNotSupportedException {
        return delegate.getParentLogger();
    }

    @Override
    public <T> T unwrap(Class<T> iface) throws SQLException {
        return delegate.unwrap(iface);
    }

    @Override
    public boolean isWrapperFor(Class<?> iface) throws SQLException {
        return delegate.isWrapperFor(iface);
    }
}
