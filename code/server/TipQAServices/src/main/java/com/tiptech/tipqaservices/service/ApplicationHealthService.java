package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import javax.naming.NamingException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ApplicationHealthService")
@Scope("singleton")
public class ApplicationHealthService {
  
    @Autowired
    ConnectionStats connectionStats;
    
    public String getDatabaseConnectionStats() throws NamingException, Throwable {
        return connectionStats.getConnectionStats();
    }
}
