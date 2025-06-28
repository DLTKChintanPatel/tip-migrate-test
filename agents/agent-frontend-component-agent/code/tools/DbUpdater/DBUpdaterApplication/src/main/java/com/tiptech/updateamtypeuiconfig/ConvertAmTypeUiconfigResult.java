// LINT_TAG 2890E2774934AB418004A4385B07627F6A0D923237DA9ED0C49B3B6CCCF1EB1B
package com.tiptech.updateamtypeuiconfig;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.tiptech.dbupdaterapplication.DatabaseConnection;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.domain.GUiLayout;
import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.tipqadatamodel.util.TipUtils;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.boot.MetadataSources;
import org.hibernate.boot.registry.StandardServiceRegistry;
import org.hibernate.boot.registry.StandardServiceRegistryBuilder;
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

    public void convertAmTypeResult(ConnectionSettings connectionSettings, String fileName) throws Exception {
        sessionFactory = getSessionFactoryForConfiguration(connectionSettings);
        session = sessionFactory.openSession();
        session.beginTransaction();
        if (isReadyForUpdate(fileName)) {
            Map<String, String> numericToStringIdForAuditIdentification = getMapNumericToStringIdForAuditIdentification();
            Map<String, String> numericToStringIdForAuditResult = getMapNumericToStringIdForAuditResult();
            List<GUiLayout> gUiLayouts = getGUiLayoutRecords();
            for(GUiLayout gUiLayout : gUiLayouts) {
                if (!isNull(gUiLayout.getLayout())) {
                    Clob clobObject = gUiLayout.getLayout();
                    String clobString = TipUtils.clobToString(clobObject);
                    String layoutString = replaceIdWithStringValue(clobString,
                            "auditResult".equals(gUiLayout.getScreenName())
                                    ? numericToStringIdForAuditResult : numericToStringIdForAuditIdentification);
                    Clob clob = session.getLobHelper().createClob(layoutString);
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
        List<String> screenName = new ArrayList<>();
        screenName.add("auditIdentification");
        screenName.add("auditResult");
        BaseDAO baseDAO = new BaseDAO();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "screenName", screenName, "gUiLayoutId"));
        return baseDAO.queryList(GUiLayout.class, conditions, session);
    }

    public boolean isReadyForUpdate(String fileName) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * FROM SQL_UPDATE S WHERE S.UPDATE_FILENAME = :fileName AND S.VERSION = '10.0.0.16'");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("fileName", fileName);
        return query.list().isEmpty();
    }

    public String replaceIdWithStringValue(String layoutString, Map<String, String> map) {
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
                        String value = elementJsonObject.get("id").getAsString();
                        if (value != null) {
                            String newID = map.get(value);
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

    public Map<String, String> getMapNumericToStringIdForAuditIdentification() {
        Map<String, String> map = new HashMap<>();
        map.put("1", "summary");
        map.put("2", "objCommentText");
        map.put("3", "vname");
        map.put("4", "supplier");
        map.put("5", "siteCode") ;
        map.put("6", "scheduledDate");
        map.put("7", "toBeAudited");
        map.put("8", "dateCompleted");
        map.put("9", "assignedTo");
        map.put("10", "location");
        map.put("11", "factoryCode");
        map.put("12", "programCode");
        map.put("13", "dateStarted");
        map.put("14", "startedBy");
        map.put("15", "project");
        map.put("16", "fracasIdentifier") ;
        map.put("17", "revision");
        map.put("18", "whoModified");
        map.put("19", "dateModified");
        map.put("20", "customerNumber");
        map.put("21", "auditStatus");
        map.put("22", "auditType");
        map.put("23", "businessUnit");
        map.put("24", "amsn");
        map.put("25", "approvedBy");
        map.put("26", "assignedToName");
        map.put("27", "auditApproved") ;
        map.put("28", "auditPerformedBy");
        map.put("29", "auditPerformedByName");
        map.put("30", "completedByName");
        map.put("31", "completedBy");
        map.put("32", "customerName");
        map.put("33", "dateApproved");
        map.put("34", "passFail");
        map.put("35", "scheduleComments");
        map.put("36", "auditTypeRev");
        return map;
    }

    public Map<String, String> getMapNumericToStringIdForAuditResult() {
        Map<String, String> map = new HashMap<>();
        map.put("1", "instructionText");
        map.put("2", "resultText");
        map.put("3", "revision");
        map.put("4", "revisionDate");
        map.put("5", "auditorsRemarks") ;
        map.put("6", "passFail");
        map.put("8", "dateAuditCompleted");
        map.put("9", "revisedBy");
        map.put("10", "completedByName");
        map.put("11", "dateStarted");
        map.put("12", "auditPerformedBy");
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
            connectionUrl = DatabaseConnection.getMSSQLConnectionUrlForExternalUpdates(connectionSettings);
        } else {
            throw new IllegalArgumentException("dbType must be Oracle or MSSQL");
        }
        prop.setProperty("hibernate.dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.username", connectionSettings.getUserName());
        prop.setProperty("hibernate.connection.password", connectionSettings.getPassword());

        prop.setProperty("hibernate.connection.isolation", String.valueOf(Connection.TRANSACTION_SERIALIZABLE));

        StandardServiceRegistry registry = new StandardServiceRegistryBuilder()
                .configure("hibernate.cfg.xml").applySettings(prop) // configures settings from hibernate.cfg.xml
                .build();
        SessionFactory sessionFactoryHost = new MetadataSources( registry ).buildMetadata().buildSessionFactory();

        return sessionFactoryHost;
    }

}
