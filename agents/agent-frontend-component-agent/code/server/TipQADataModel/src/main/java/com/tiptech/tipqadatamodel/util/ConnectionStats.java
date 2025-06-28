// LINT_TAG 30F0EAB13288DBA9660AC8A1DDE75AC4AB9DE6ED7BEAD32C109EA8A90383CF88
package com.tiptech.tipqadatamodel.util;

import java.sql.Connection;
import java.sql.Driver;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.logging.Level;
import java.util.logging.Logger;

import jakarta.annotation.PostConstruct;
import org.apache.commons.lang3.StringUtils;
import org.apache.tomcat.dbcp.dbcp2.BasicDataSource;
import javax.naming.InitialContext;
import javax.naming.NamingException;
import javax.sql.DataSource;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component(value = "ConnectionStats")
@Scope("singleton")
public class ConnectionStats {

    public static SUPPORTED_DATABASES USED_DATABASE;

    public enum SUPPORTED_DATABASES {

        ORACLE, MSSQL
    };

    @PostConstruct
    public void initializeOnStartup() {
        getConnectionStats();
    }
 
    private void initializeDBConfiguration() {
        Connection conn = null;
        try {
            System.getProperties().put("hibernate.id.new_generator_mappings", "false");
            //System.getProperties().put("javax.xml.soap.MessageFactory", "com.sun.xml.messaging.saaj.soap.ver1_1.SOAPMessageFactory1_1Impl");
            System.getProperties().put("jakarta.xml.soap.SAAJMetaFactory", "com.sun.xml.messaging.saaj.soap.SAAJMetaFactoryImpl");

            InitialContext ctx = new InitialContext();
            Object dsObj = ctx.lookup("java:comp/env/jdbc/tipqa");
            final String dsName = dsObj.getClass().getName();
            Logger.getLogger(ConnectionStats.class.getName()).log(Level.INFO, "DataSource: " + dsName);
            System.out.print("DataSource: " + dsName);
            DataSource dataSourceObj = (DataSource) dsObj;

            conn = dataSourceObj.getConnection();
            String driverClassUrl = conn.getMetaData().getURL();
            Logger.getLogger(ConnectionStats.class.getName()).log(Level.INFO, "Database Driver: " + driverClassUrl);
            System.out.println("Database Driver URL: " + driverClassUrl);
            String classPath = System.getProperty("java.class.path");
            String classPathMessage = "The classpath details are : "+classPath;
            System.out.println(classPathMessage);
            Logger.getLogger(ConnectionStats.class.getName()).log(Level.INFO, classPathMessage);
            if (StringUtils.containsIgnoreCase(driverClassUrl, "microsoft") || StringUtils.containsIgnoreCase(driverClassUrl, "sqlserver")) {
                USED_DATABASE = SUPPORTED_DATABASES.MSSQL;
            } else if (driverClassUrl.contains("oracle")) {
                USED_DATABASE = SUPPORTED_DATABASES.ORACLE;
            } else {
                Logger.getLogger(ConnectionStats.class.getName()).log(Level.SEVERE, "Unsupported database : Database Driver: " + driverClassUrl);
                throw new IllegalStateException("UNKNOWN DATABASE" + driverClassUrl);
            }
        } catch (NamingException nex) {
            Logger.getLogger(ConnectionStats.class.getName()).log(Level.SEVERE, "Naming exception while defining initial contect", nex);
        } catch (SQLException ex) {
            Logger.getLogger(ConnectionStats.class.getName()).log(Level.SEVERE, "Unable to get Connection", ex);
        } catch (Throwable ex) {
            Logger.getLogger(ConnectionStats.class.getName()).log(Level.SEVERE, "Exception occured", ex);
        } finally {
            try {
                if (conn != null) {
                    conn.close();
                    conn = null;
                }
            } catch (SQLException ex) {
                Logger.getLogger(ConnectionStats.class.getName()).log(Level.SEVERE, "Unable to release connection", ex);
            }
        }
    }

    public String getConnectionStats() {
        String connectionStats = "Unable to provide ConnectionStats";
        try {
			if (USED_DATABASE == null) {
                initializeDBConfiguration();
            }
            InitialContext ctx = new InitialContext();
            Object dsObj = ctx.lookup("java:comp/env/jdbc/tipqa");
            final String dsName = dsObj.getClass().getName();

            connectionStats = "Unable to provide ConnectionStats for " + dsName;
            if (("org.jboss.as.connector.subsystems.datasources.WildFlyDataSource").equals(dsName)) {
                //Retreive ConnectionState from WildFlyDataSource

            } else if (("weblogic.jdbc.common.internal.RmiDataSource").equals(dsName)) {
                //Retreive ConnectionState from WebLogicDataSource

            } else if (("org.apache.tomcat.dbcp.dbcp2.BasicDataSource").equals(dsName)) {
                BasicDataSource ds = (BasicDataSource) ctx.lookup("java:comp/env/jdbc/tipqa");
                connectionStats
                        = "JDBC URL: " + ds.getUrl()
                        + "  JDBC User: " + ds.getUsername()
                        + "  Pool initial size: " + ds.getInitialSize()
                        + "  Pool max active: " + ds.getMaxTotal()
                        + "  Number of active connections: " + ds.getNumActive()
                        + "  Number of idle connections: " + ds.getNumIdle();
            } else {
                throw new IllegalStateException("UNKNOWN datasource" + dsName);
            }
        } catch (NamingException nex) {
            Logger.getLogger(ConnectionStats.class.getName()).log(Level.SEVERE, "Naming exception while defining initial contect", nex);
        } catch (Throwable ex) {
            Logger.getLogger(ConnectionStats.class.getName()).log(Level.SEVERE, "Exception occured", ex);
        }
        return connectionStats;
    }
}
