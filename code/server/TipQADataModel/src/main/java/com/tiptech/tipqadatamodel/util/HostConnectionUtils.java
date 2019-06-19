// LINT_TAG 65B856215C60394B0EC03810E99EFBC0699CAD5B0EB0C289A85F88F43A036ACB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;
import java.util.Properties;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.HibernateException;
import org.hibernate.SessionFactory;
//import org.hibernate.boot.Metadata;
//import org.hibernate.boot.MetadataSources;
//import org.hibernate.boot.registry.StandardServiceRegistry;
//import org.hibernate.boot.registry.StandardServiceRegistryBuilder;
import org.hibernate.cfg.Configuration;

/**
 *
 * @author mob
 */
//@Scope("singleton")
public final class HostConnectionUtils {
   
    final static Logger logger = LogManager.getLogger(HostConnectionUtils.class);
    
    public static Map<String, SessionFactory> sessionFactories = new HashMap<>();
    
    //public static SessionFactory sessionFactoryORA = null;
//    public static final SessionFactory sessionFactoryCP = null;
//    public static final SessionFactory sessionFactorySAP = null;
//    public static final SessionFactory sessionFactoryMANU = null;
//    public static final SessionFactory sessionFactoryINFOR = null;
    

    /** @TODO: Need to create ConnectionFactory for each HOST and Host version 
     *          Also for each DB type - Oracle MSSQL
     *  Oracle EBS + R12
     *  Oracle EBS + R12.2.5
     *  CP + 7.1
     *  CP + 7.1.1
     *  ..so forth
     *  Once complete, probably we can rename the calling method getOracleEBSConnection to getHostConnections and move to InterfaceDAO
     */
    public static Boolean generateConnectionFactories(InterfaceProfileToBuDTO interfaceProfile) throws SQLException {
        Boolean response = false;

        String sessionFactoryKey = interfaceProfile.getBusinessUnit() + interfaceProfile.getMrpType() + interfaceProfile.getMrpVersion();
        if (isNullorEmpty(sessionFactoryKey)) {
            //
        } else if (sessionFactories.containsKey(sessionFactoryKey)) {
            response = true;
        } else { 
            try {
                if (!isNullorEmpty(interfaceProfile.getDbConnUrl()) && !isNullorEmpty(interfaceProfile.getSchemaName()) && !isNullorEmpty(interfaceProfile.getSchemaPassword())) {
                    Properties prop = new Properties();
                    prop.setProperty("dialect", "org.hibernate.dialect.OracleDialect");
                    prop.setProperty("hibernate.connection.driver_class", "oracle.jdbc.driver.OracleDriver");
                    prop.setProperty("hibernate.connection.url", interfaceProfile.getDbConnUrl());
                    prop.setProperty("hibernate.connection.username", interfaceProfile.getSchemaName());
                    prop.setProperty("hibernate.connection.password", interfaceProfile.getSchemaPassword());

                    SessionFactory sessionFactoryHost = new Configuration()
                        .addPackage("com.tiptech.tipqadatamodel")
                        .addProperties(prop)
                        .buildSessionFactory();
                    
                    sessionFactories.putIfAbsent(sessionFactoryKey, sessionFactoryHost);
                    response = true;
                }
            }
            catch (Exception e) {
                System.err.println("Host SessionFactory creation failed for sessionFactoryKey: " + sessionFactoryKey + " " + e.getMessage());
                
//                agentLog.pushAgentLog(EnumTypes.MRP_TYPE.ORACLE.getValue(), 
//                        EnumTypes.INTERFACE_TYPE.ORACETOQA.getValue(), 
//                        "???", 
//                        schemaName,
//                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.FATAL.getValue(), 
//                        "Oracle EBS SessionFactory creation failed: " + e.getMessage());
                //throw new ExceptionInInitializerError(th);
                
            }
        }
        
        return response;
    }

    public static void destroyConnectionFactories() throws HibernateException {
        sessionFactories.values().forEach((sessionFactoryHost) -> {
            sessionFactoryHost.close();
        });
    }
    
    public static SessionFactory getHostConnectionFactory(String businessUnit, String mrpType, String mrpVersion) {
        SessionFactory response = null;
        
        String sessionFactoryKey = businessUnit + mrpType + mrpVersion;
        
        if (sessionFactories.containsKey(sessionFactoryKey)) {
            response = sessionFactories.get(sessionFactoryKey);
        }
        
        return response;
    }
        
//    public static final SessionFactory sessionFactoryORA = null;
//    static {
//        try {
//            Properties prop = new Properties();
//            prop.setProperty("dialect", "org.hibernate.dialect.OracleDialect");
//            prop.setProperty("hibernate.connection.driver_class", "oracle.jdbc.driver.OracleDriver");
//            prop.setProperty("hibernate.connection.url", "jdbc:oracle:thin:@erpr12:1521:vis");
//            prop.setProperty("hibernate.connection.username", "TIPQA710");
//            prop.setProperty("hibernate.connection.password", "TipqaAdmin1");
//
//            sessionFactoryORA = new Configuration()
//                .addPackage("com.tiptech.tipqadatamodel")
//                .addProperties(prop)
//                .buildSessionFactory();
//        }
//        catch (Throwable th) {
//            System.err.println("Oracle EBS SessionFactory creation failed" + th);
//            throw new ExceptionInInitializerError(th);
//        }
//    }

//    public static Session getHostSession()
//            throws HibernateException {
//        return sessionFactoryORA.openSession();
//    }
    
//    public static final SessionFactory sessionFactoryHost;
//
//    static {
//        try {
//            StandardServiceRegistry standardRegistry = new StandardServiceRegistryBuilder().configure("oracleEBS.cfg.xml").build();
//            Metadata metaData = new MetadataSources(standardRegistry).getMetadataBuilder().build();
//            sessionFactoryHost = metaData.getSessionFactoryBuilder().build();
//        } 
//        catch (Throwable th) {
//            System.err.println("Oracle EBS SessionFactory creation failed" + th);
//            throw new ExceptionInInitializerError(th);
//        }
//    }
    
}
