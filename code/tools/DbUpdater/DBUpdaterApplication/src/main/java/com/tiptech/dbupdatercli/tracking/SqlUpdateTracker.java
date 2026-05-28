package com.tiptech.dbupdatercli.tracking;

import com.tiptech.dbupdatercli.jdbc.JdbcHelper;
import com.tiptech.dbupdaterapplication.ConnectionSettings;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class SqlUpdateTracker {

    private static final Logger log = LoggerFactory.getLogger(SqlUpdateTracker.class);

    private final ConnectionSettings cs;

    public SqlUpdateTracker(ConnectionSettings cs) {
        this.cs = cs;
    }

    public boolean isAlreadyExecuted(String fileName) throws Exception {
        String sql = "SELECT COUNT(*) FROM SQL_UPDATE WHERE UPDATE_FILENAME = ? AND COMPLETED IS NOT NULL";
        try (Connection conn = JdbcHelper.openConnection(cs);
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, fileName);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() && rs.getInt(1) > 0;
            }
        } catch (Exception ex) {
            log.warn("Failed to check SQL_UPDATE for {}: {} - assuming NOT executed", fileName, ex.getMessage());
            return false;
        }
    }
}
