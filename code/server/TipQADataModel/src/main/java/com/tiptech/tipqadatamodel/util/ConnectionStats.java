package com.tiptech.tipqadatamodel.util;

import java.sql.Connection;
import java.sql.Driver;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.logging.Level;
import java.util.logging.Logger;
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
    public enum SUPPORTED_DATABASES {ORACLE, MSSQL};
   
    public String getConnectionStats() throws NamingException {
        InitialContext ctx = new InitialContext();
        Object dsObj = ctx.lookup("java:comp/env/jdbc/tipqa");
        System.out.print("DataSource: "+dsObj.getClass().getName());
        String dsName = dsObj.getClass().getName();
        DataSource dataSourceObj = (DataSource)dsObj;
        Connection conn = null;
        try {
            try {
                conn = dataSourceObj.getConnection();
            } catch (SQLException ex) {
                Logger.getLogger(ConnectionStats.class.getName()).log(Level.SEVERE, null, ex);
            }
            String driverClass = "";
            try {
                Driver drv = DriverManager.getDriver(conn.getMetaData().getURL());
                driverClass = drv.getClass().getName();
                System.out.println("Database Driver: "+driverClass);
            } catch (SQLException ex) {
                Logger.getLogger(ConnectionStats.class.getName()).log(Level.SEVERE, null, ex);
            }
            if(driverClass.contains("microsoft")) {
                USED_DATABASE = SUPPORTED_DATABASES.MSSQL;
            } else if(driverClass.contains("oracle")) {
                USED_DATABASE = SUPPORTED_DATABASES.ORACLE;
            } else {
                return "UNKNOWN DATABASE";
            }
        } finally {
            try {
                conn.close();
            } catch (SQLException ex) {
                Logger.getLogger(ConnectionStats.class.getName()).log(Level.SEVERE, null, ex);           
            }
        }
        
        if(dsName.equals("org.jboss.as.connector.subsystems.datasources.WildFlyDataSource")){
           //Retreive ConnectionState from WildFlyDataSource
           
        }else if(dsName.equals("weblogic.jdbc.common.internal.RmiDataSource")){
            //Retreive ConnectionState from WebLogicDataSource
       
        }else if(dsName.equals("org.apache.tomcat.dbcp.dbcp2.BasicDataSource")){
            BasicDataSource ds = (BasicDataSource)ctx.lookup("java:comp/env/jdbc/tipqa");
            String response = 
                "JDBC URL: " + ds.getUrl() +
                "  JDBC User: " + ds.getUsername() +
                "  Pool initial size: " + ds.getInitialSize() +
                "  Pool max active: " + ds.getMaxTotal() +
                "  Number of active connections: " + ds.getNumActive() +
                "  Number of idle connections: " + ds.getNumIdle();
            return response;
        }else{
            return "Unable to provide ConnectionStats for "+dsObj.getClass().getName();
        }
        return "Unable to provide ConnectionStats for "+dsObj.getClass().getName();
    }
}
