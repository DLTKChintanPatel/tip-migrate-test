// LINT_TAG 8BF3D41F939E91F4EE1ACFD1B8998EE21EE40DAFCCA3170D3FBDCE8F91381ED5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.sql.SQLException;
import java.util.Objects;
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
    
    public static SessionFactory sessionFactoryORA = null;
//    public static final SessionFactory sessionFactoryCP = null;
//    public static final SessionFactory sessionFactorySAP = null;
//    public static final SessionFactory sessionFactoryMANU = null;
//    public static final SessionFactory sessionFactoryINFOR = null;
    
    /** @TODO: Need to create ConnectionFactory for each HOST and Host version
     *  Oracle EBS + R12
     *  Oracle EBS + R12.2.5
     *  Probably, we should create a list or a map of ConnectionFactories
     */
    public static Boolean generateConnectionFactory(String url, String schemaName, String schemaPassword) throws SQLException {
        Boolean response = false;
        if (Objects.isNull(sessionFactoryORA)) {
            try {
                if (!isNullorEmpty(url) && !isNullorEmpty(schemaName) && !isNullorEmpty(schemaPassword)) {
                    Properties prop = new Properties();
                    prop.setProperty("dialect", "org.hibernate.dialect.OracleDialect");
                    prop.setProperty("hibernate.connection.driver_class", "oracle.jdbc.driver.OracleDriver");
                    prop.setProperty("hibernate.connection.url", url);
                    prop.setProperty("hibernate.connection.username", schemaName);
                    prop.setProperty("hibernate.connection.password", schemaPassword);

                    sessionFactoryORA = new Configuration()
                        .addPackage("com.tiptech.tipqadatamodel")
                        .addProperties(prop)
                        .buildSessionFactory();
                    response = true;
                }
            }
            catch (Exception e) {
                System.err.println("Oracle EBS SessionFactory creation failed: " + e.getMessage());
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

    public static void destroyConnectionFactory() throws HibernateException {
        if (!Objects.isNull(sessionFactoryORA)) {
            sessionFactoryORA.close();
        }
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
