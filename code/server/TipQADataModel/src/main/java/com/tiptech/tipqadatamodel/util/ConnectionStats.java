/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

//JPC 1/11/16 no longer using dbcp, using Tomcat's JDBC JNDI provider. 
//import org.apache.commons.dbcp2.BasicDataSource;
//import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

/**
 *
 * @author jpc
 */
@Repository
public class ConnectionStats {
    
//    @Autowired
//    BasicDataSource dataSource;
    
    public int getOpenConnections(){
        return 0;  //dataSource.getMaxTotal() - dataSource.getNumActive();
    }
}
