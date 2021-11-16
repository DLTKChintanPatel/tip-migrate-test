// LINT_TAG 419CE1D673798E9BAF01B1B1AC2357B320C1501CFC4AAE62C81E75DD06FB3210
package com.tiptech.updateamtypeuiconfig.main;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.tiptech.dbupdaterapplication.DatabaseConnection;
import com.tiptech.tipqadatamodel.domain.GUiLayout;
import com.tiptech.dbupdaterapplication.ConnectionSettings;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;
import org.hibernate.query.NativeQuery;

import java.sql.Clob;
import java.sql.Connection;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.Set;


import static java.util.Objects.isNull;

public class ConvertAmTypeUiconfigResult {
    private SessionFactory sessionFactory;
    private Session session;

    public void convertAmTypeResult (ConnectionSettings connectionSettings,String fileName) throws Exception {
        dbType = connectionSettings.getDatabaseType();
        sessionFactory = getSessionFactoryForConfiguration(connectionSettings);
        session = sessionFactory.openSession();
        session.beginTransaction();
        if (!isExecuted(fileName)) {
            Map<Long, String> numericToStringIdForAuditIdentification = getMapNumericToStringIdForAuditIdentification();
            Map<Long, String> numericToStringIdForAuditResult = getMapNumericToStringIdForAuditResult();
            List<GUiLayout> gUiLayouts = getGUiLayoutRecords();
            for(GUiLayout gUiLayout : gUiLayouts) {
                if (!isNull(gUiLayout.getLayout())) {
                    Clob clobObject = gUiLayout.getLayout();
                    String clobString = clobObject.getSubString(1, (int) clobObject.length());
                    String layoutString = replaceIdWithStringValue(clobString,
                            "auditResult".equals(gUiLayout.getScreenName())
                                    ? numericToStringIdForAuditResult : numericToStringIdForAuditIdentification);
                    Clob clob = org.hibernate.Hibernate.getLobCreator(session).createClob(layoutString);
                    gUiLayout.setLayout(clob);
                    session.saveOrUpdate(gUiLayout);

                }
            }
            session.getTransaction().commit();
        }
        session.close();
        sessionFactory.close();
    }

    public List<GUiLayout> getGUiLayoutRecords() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT G.SCREEN_NAME, G.TYPE_CODE, G.BUSINESS_UNIT, G.LAYOUT, G.TYPE_REV \n");
        sql.append("FROM G_UI_LAYOUT G \n");
        sql.append("WHERE G.SCREEN_NAME = 'auditIdentification' OR G.SCREEN_NAME = 'auditResult'\n");
        NativeQuery query = session.createNativeQuery(sql.toString());

        List<Object[]> results = query.list();
        List<GUiLayout> response = new ArrayList<>();
        for(Object[] result : results) {
            GUiLayout gUiLayout = new GUiLayout(session,result);
            response.add(gUiLayout);
        }
        return response;
    }

    public boolean isExecuted(String fileName) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * FROM SQL_UPDATE S WHERE S.UPDATE_FILENAME = :fileName AND S.VERSION = '10.0.0.16'");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("fileName", fileName);
        return !query.list().isEmpty();
    }

    public String replaceIdWithStringValue(String layoutString,Map<Long, String> map) {
        JsonObject layoutJsonObject = new JsonParser().parse(layoutString).getAsJsonObject();
        if (layoutJsonObject != null) {
            Set<Map.Entry<String, JsonElement>> entries = layoutJsonObject.entrySet();
            for (Map.Entry<String, JsonElement> entry : entries) {
                JsonArray elements = entry.getValue().getAsJsonArray();
                for (JsonElement element : elements) {
                    JsonObject elementJsonObject = element.getAsJsonObject();
                    if (elementJsonObject != null) {
                        JsonElement id = elementJsonObject.get("id");
                        JsonElement isCustomElement = elementJsonObject.get("isCustomElement");
                        if (id == null || isCustomElement != null) {
                            continue;
                        }
                        Long value = elementJsonObject.get("id").getAsLong();
                        if (value != null) {
                            String oldID = elementJsonObject.get("id").toString();
                            String newID = map.get(Long.parseLong(oldID));
                            if (newID != null) {
                                elementJsonObject.addProperty("id", newID);
                            }
                        }
                    }
                }
            }
            return layoutJsonObject.toString();
        } else {
            return layoutString;
        }
    }

    public Map<Long,String> getMapNumericToStringIdForAuditIdentification() {
        Map<Long,String> map = new HashMap<Long,String>();

        map.put(1L,"summary");
        map.put(2L,"objCommentText");
        map.put(3L,"vname");
        map.put(4L,"supplier");
        map.put(5L,"siteCode") ;
        map.put(6L,"scheduledDate");
        map.put(7L,"toBeAudited");
        map.put(8L,"dateCompleted");
        map.put(9L,"assignedTo");
        map.put(10L,"location");
        map.put(11L,"factoryCode");
        map.put(12L,"programCode");
        map.put(13L,"dateStarted");
        map.put(14L,"startedBy");
        map.put(15L,"project");
        map.put(16L,"fracasIdentifier") ;
        map.put(17L,"revision");
        map.put(18L,"whoModified");
        map.put(19L,"dateModified");
        map.put(20L,"customerNumber");
        map.put(21L,"auditStatus");
        map.put(22L,"auditType");
        map.put(23L,"businessUnit");
        map.put(24L,"amsn");
        map.put(25L,"approvedBy");
        map.put(26L,"assignedToName");
        map.put(27L,"auditApproved") ;
        map.put(28L,"auditPerformedBy");
        map.put(29L,"auditPerformedByName");
        map.put(30L,"completedByName");
        map.put(31L,"completedBy");
        map.put(32L,"customerName");
        map.put(33L,"dateApproved");
        map.put(34L,"passFail");
        map.put(35L,"scheduleComments");
        map.put(36L,"auditTypeRev");

        return map;
    }

    public Map<Long,String> getMapNumericToStringIdForAuditResult() {
        Map<Long,String> map = new HashMap<Long,String>();

        map.put(1L,"instructionText");
        map.put(2L,"resultText");
        map.put(3L,"revision");
        map.put(4L,"revisionDate");
        map.put(5L,"auditorsRemarks") ;
        map.put(6L,"passFail");
        map.put(8L,"dateAuditCompleted");
        map.put(9L,"revisedBy");
        map.put(10L,"completedByName");
        map.put(11L,"dateStarted");
        map.put(12L,"auditPerformedBy");

        return map;
    }

    private SessionFactory getSessionFactoryForConfiguration(ConnectionSettings connectionSettings) {
        Properties prop = new Properties();
        String dialect = null;
        String driverClass = null;
        String connectionUrl = null;

        if ("oracle".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipOracleDialect";
            driverClass = "oracle.jdbc.driver.OracleDriver";
            connectionUrl = DatabaseConnection.getOracleConnectionUrlForConvertRiResult(connectionSettings);
        } else if ("mssql".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipSqlServerDialect";
            driverClass = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
            connectionUrl = DatabaseConnection.getMSSQLConnectionUrlForConvertRiResult(connectionSettings);
        } else {
            throw new IllegalArgumentException("dbType must be Oracle or MSSQL");
        }
        prop.setProperty("hibernate.dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.username", connectionSettings.getUserName());
        prop.setProperty("hibernate.connection.password", connectionSettings.getPassword());

        System.setProperty("com.sun.xml.bind.v2.bytecode.ClassTailor.noOptimize", "true");

        Configuration config = new Configuration();
        config.addResource("hibernate.cfg.xml");
        config.addProperties(prop);
        config = config.configure();
        config.setProperty("hibernate.connection.isolation", String.valueOf(Connection.TRANSACTION_REPEATABLE_READ));
        SessionFactory sessionFactoryHost = config.buildSessionFactory();
        return sessionFactoryHost;
    }

}
