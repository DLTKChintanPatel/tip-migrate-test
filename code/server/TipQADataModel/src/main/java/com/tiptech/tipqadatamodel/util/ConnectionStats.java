package com.tiptech.tipqadatamodel.util;

import org.apache.tomcat.dbcp.dbcp2.BasicDataSource;
import javax.naming.InitialContext;
import javax.naming.NamingException;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component
@Scope("singleton")
public class ConnectionStats {
    
    public String getConnectionStats() throws NamingException {
        InitialContext ctx = new InitialContext();
        BasicDataSource ds = (BasicDataSource)ctx.lookup("java:comp/env/jdbc/tipqa");
        String response = 
            "JDBC URL: " + ds.getUrl() +
            "  JDBC User: " + ds.getUsername() +
            "  Pool initial size: " + ds.getInitialSize() +
            "  Pool max active: " + ds.getMaxTotal() +
            "  Number of active connections: " + ds.getNumActive() +
            "  Number of idle connections: " + ds.getNumIdle();
        return response;
    }
}
