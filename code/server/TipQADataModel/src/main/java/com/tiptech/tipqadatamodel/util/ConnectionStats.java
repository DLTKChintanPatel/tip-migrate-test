package com.tiptech.tipqadatamodel.util;

import org.apache.tomcat.dbcp.dbcp2.BasicDataSource;
import javax.naming.InitialContext;
import javax.naming.NamingException;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component(value = "ConnectionStats")
@Scope("singleton")
public class ConnectionStats {
    
    public String getConnectionStats() throws NamingException {
        InitialContext ctx = new InitialContext();
        Object dsObj = ctx.lookup("java:comp/env/jdbc/tipqa");
        System.out.print("DataSource: "+dsObj.getClass().getName());
        if(dsObj.getClass().getName().equals("org.jboss.as.connector.subsystems.datasources.WildFlyDataSource")){
           //Retreive ConnectionState from WildFlyDataSource
            
        }else if(dsObj.getClass().getName().equals("weblogic.jdbc.common.internal.RmiDataSource")){
            //Retreive ConnectionState from WebLogicDataSource
       
        }else if(dsObj.getClass().getName().equals("org.apache.tomcat.dbcp.dbcp2.BasicDataSource")){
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
