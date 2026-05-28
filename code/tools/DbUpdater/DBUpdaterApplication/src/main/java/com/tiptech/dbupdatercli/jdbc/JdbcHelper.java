package com.tiptech.dbupdatercli.jdbc;

import com.tiptech.dbupdaterapplication.ConnectionSettings;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public final class JdbcHelper {

    private JdbcHelper() {}

    public static Connection openConnection(ConnectionSettings cs) throws Exception {
        Class.forName("oracle.jdbc.driver.OracleDriver");
        String url = cs.getConnectionUrl();
        if (url != null && !url.contains("jdbc:oracle:thin:@")) {
            url = "jdbc:oracle:thin:@" + url;
        }
        return DriverManager.getConnection(url, cs.getUserName(), cs.getPassword());
    }

    public static void runSql(Connection connection, String sql) throws SQLException {
        try (Statement stmt = connection.createStatement()) {
            stmt.execute(sql);
        }
    }

    public static ResultSet executeSql(Connection connection, String sql) throws SQLException {
        Statement stmt = connection.createStatement();
        return stmt.executeQuery(sql);
    }
}
