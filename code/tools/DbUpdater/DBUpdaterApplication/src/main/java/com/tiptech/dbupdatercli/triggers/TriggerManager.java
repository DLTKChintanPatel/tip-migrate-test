package com.tiptech.dbupdatercli.triggers;

import com.tiptech.dbupdatercli.jdbc.JdbcHelper;
import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dbupdaterapplication.TriggerService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

public class TriggerManager {

    private static final Logger log = LoggerFactory.getLogger(TriggerManager.class);

    private static final List<String> IGNORED_TRIGGERS = List.of(
            "AC_ID_ASSOCIATION_SEQ_TR",
            "AC_ID_ASSOCIATION_AUDIT_SEQ_TR",
            "Q_SAVED_QUERY_SEC_GRP_REL_TR"
    );

    private final ConnectionSettings cs;
    private final List<String> disabledTriggers = new ArrayList<>();

    public TriggerManager(ConnectionSettings cs) {
        this.cs = cs;
    }

    public void disableAll() throws Exception {
        Set<String> tipqaTriggers = TriggerService.readTipqaTriggersFromClasspath();
        log.info("Found {} TIPQA-defined triggers (will stay enabled)", tipqaTriggers.size());

        try (Connection conn = JdbcHelper.openConnection(cs);
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(
                     "SELECT TRIGGER_NAME FROM USER_TRIGGERS WHERE STATUS = 'ENABLED'")) {
            while (rs.next()) {
                String name = rs.getString(1);
                if (!IGNORED_TRIGGERS.contains(name) && !tipqaTriggers.contains(name)) {
                    disabledTriggers.add(name);
                }
            }
        }
        try (Connection conn = JdbcHelper.openConnection(cs);
             Statement stmt = conn.createStatement()) {
            for (String t : disabledTriggers) {
                stmt.execute("ALTER TRIGGER " + t + " DISABLE");
            }
        }
        log.info("Disabled {} non-TIPQA triggers", disabledTriggers.size());
    }

    public void enableAll() {
        try (Connection conn = JdbcHelper.openConnection(cs);
             Statement stmt = conn.createStatement()) {
            for (String t : disabledTriggers) {
                try {
                    stmt.execute("ALTER TRIGGER " + t + " ENABLE");
                } catch (Exception ex) {
                    log.warn("Failed to re-enable trigger {}: {}", t, ex.getMessage());
                }
            }
            log.info("Re-enabled {} triggers", disabledTriggers.size());
        } catch (Exception ex) {
            log.error("Failed to open connection for trigger re-enable: {}", ex.getMessage(), ex);
        }
    }
}
