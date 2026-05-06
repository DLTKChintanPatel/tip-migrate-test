// LINT_TAG 127DB4F9FAD8CB4EB789C89B549DC53E6888785AD3F9B41FCD84DB94084A341A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;


import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.HibernateException;
import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;
import java.util.Properties;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

//import org.hibernate.boot.Metadata;
//import org.hibernate.boot.MetadataSources;
//import org.hibernate.boot.registry.StandardServiceRegistry;
//import org.hibernate.boot.registry.StandardServiceRegistryBuilder;

/**
 *
 * @author mob
 */
//@Scope("singleton")
public final class HostConnectionUtils {
   
    final static Logger logger = LogManager.getLogger(HostConnectionUtils.class);
    
    private static Map<String, SessionFactory> sessionFactories = new ConcurrentHashMap<>();
    private static Map<String, InterfaceProfileToBuDTO> interfaceProfilesForERP = new ConcurrentHashMap<>();
    
    //public static SessionFactory sessionFactoryORA = null;
//    public static final SessionFactory sessionFactoryCP = null;
//    public static final SessionFactory sessionFactorySAP = null;
//    public static final SessionFactory sessionFactoryMANU = null;
//    public static final SessionFactory sessionFactoryINFOR = null;
    

    /** @TODO: Need to create ConnectionFactory for each HOST and Host version 
     *          Also for each DB type - Oracle & MSSQL
     *  BU + Oracle EBS + R12
     *  BU + Oracle EBS + R12.2.5
     *  BU + CP + 7.1
     *  BU + CP + 7.1.1
     *  ..so forth
     *  Once complete, probably we can rename the calling method getOracleEBSConnection to getHostConnections and move to InterfaceDAO
     */
    public static Boolean generateConnectionFactories(InterfaceProfileToBuDTO interfaceProfile, boolean shouldUpdateConnection) throws SQLException {
        Boolean response = false;

        String sessionFactoryKey = interfaceProfile.getBusinessUnit() + interfaceProfile.getMrpType() + interfaceProfile.getMrpVersion();
        if (isNullorEmpty(sessionFactoryKey)) {
            logger.log(Level.DEBUG, "The sessionFactoryKey is NULL OR EMPTY");
        } else if (sessionFactories.containsKey(sessionFactoryKey) && !shouldUpdateConnection) {
            response = true;
        } else { 
            try {
                logger.log(Level.DEBUG, "The INTERFACE PROFILE IS :"+ interfaceProfile);
                if (!isNullorEmpty(interfaceProfile.getDbConnUrl()) && !isNullorEmpty(interfaceProfile.getSchemaName()) && !isNullorEmpty(interfaceProfile.getSchemaPassword())) {
                    if( /**!interfaceProfile.getDbConnUrl().toLowerCase().contains("ddhybrid") && */
                            (!AgentUtil.isAgentUsingRestService(interfaceProfile.getMrpType(), interfaceProfile.getMrpVersion()))) {
                        SessionFactory sessionFactoryHost = getSessionFactoryForConfiguration(interfaceProfile.getInterfaceDbType(),
                                interfaceProfile.getDbConnUrl(), interfaceProfile.getSchemaName(), interfaceProfile.getSchemaPassword());
                        sessionFactories.put(sessionFactoryKey, sessionFactoryHost);
                    }
                    interfaceProfilesForERP.put(sessionFactoryKey, interfaceProfile);
                    response = true;
                } else if (interfaceProfile.getMrpType().equals(EnumTypes.MRP_TYPE.D365.getValue())
                            && !isNullorEmpty(interfaceProfile.getDbConnUrl())) {
                    interfaceProfilesForERP.put(sessionFactoryKey, interfaceProfile);
                    response = true;
                } else if (interfaceProfile.getMrpType().equals(EnumTypes.MRP_TYPE.TIPQA.getValue())) {
                    interfaceProfilesForERP.put(sessionFactoryKey, interfaceProfile);
                    response = true;
                }
            }
            catch (Exception e) {
                System.err.println("Host SessionFactory creation failed for sessionFactoryKey: " + sessionFactoryKey + " " + e.getMessage());
                logger.error("Host SessionFactory creation failed for sessionFactoryKey: " + sessionFactoryKey + " " + e.getMessage(), e);
            }
        }
        
        return response;
    }

    public static SessionFactory getSessionFactoryForConfiguration(String dbType, String connectionUrl, String userName, String password) throws Exception {
        Properties prop = new Properties();
        String dialect = null;
        String driverClass = null;
        prop.setProperty("hibernate.connection.username", userName);
        if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipERPOracleDialect";
            driverClass = "oracle.jdbc.driver.OracleDriver";
            if (connectionUrl.toLowerCase().contains("ddhybrid")) {
                driverClass = "com.ddtek.jdbc.ddhybrid.DDHybridDriver";
                prop.clear();
                prop.setProperty("hibernate.connection.schemausername", userName);
                connectionUrl = addUserNamePasswordToConnectionUrl(connectionUrl, userName, password);
            }
        } else if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipSqlServerDialect";
            driverClass = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
            if (connectionUrl.toLowerCase().contains("ddhybrid")) {
                driverClass = "com.ddtek.jdbc.ddhybrid.DDHybridDriver";
                connectionUrl = addUserNamePasswordToConnectionUrl(connectionUrl, userName, password);
            }
            connectionUrl = connectionUrl + ";encrypt=false;connectTimeout=5";
        }
        prop.setProperty("hibernate.dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.password", password);
        //prop.setProperty("hibernate.connection.provider_class", "org.hibernate.service.jdbc.connections.internal.C3P0ConnectionProvider");
        prop.setProperty("hibernate.connection.provider_class", "org.hibernate.hikaricp.internal.HikariCPConnectionProvider");
        prop.setProperty("hibernate.connection.driver_class", driverClass);

        //prop.setProperty("hibernate.c3p0.jdbcUrl", connectionUrl);

        final Properties systemProperties = System.getProperties();
        final Set<String> properties = systemProperties.stringPropertyNames();
        for (final String property : properties) {
            final String propertyValue = systemProperties.getProperty(property);
            if(((property.startsWith("hibernate.")) ||
                    (property.startsWith("oracle.")) ||
                    (property.startsWith("sqlserver.")) && !(property.contains("connectionTestQuery")))) {
                prop.setProperty(property, propertyValue);
            }

//            if(property.startsWith("hibernate.hikari")) {
//                prop.setProperty(property, propertyValue);
//            }
        }
        if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())) {
            prop.setProperty("hibernate.hikari.connectionTestQuery", "SELECT 1 FROM DUAL");
        } else if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())) {
            prop.setProperty("hibernate.hikari.connectionTestQuery", "SELECT 1");
        }
        // Fail fast when the host DB server is unreachable. Without these, HikariCP blocks
        // for its default 30 s per BU — with 6+ BUs all failing, the dashboard API hangs
        // long enough for the browser to appear stuck. 5 s per BU × 6 BUs = 30 s max.
        prop.setProperty("hibernate.hikari.connectionTimeout", "5000");
        prop.setProperty("hibernate.hikari.initializationFailTimeout", "5000");
        if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())) {
            // Oracle SQL*Net-level connect timeout — caps the TCP handshake independently of
            // HikariCP. Without this, hosts that drop packets (no RST) block the calling
            // thread for the OS TCP retransmit period (~2 min) before HikariCP can give up.
            System.setProperty("oracle.net.CONNECT_TIMEOUT", "5000");
        }

//        if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())) {
//            prop.setProperty("hibernate.c3p0.preferredTestQuery", "SELECT 1 FROM DUAL");
//        } else if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())) {
//            prop.setProperty("hibernate.c3p0.preferredTestQuery", "SELECT 1");
//        }

        SessionFactory sessionFactoryHost = new Configuration()
                .addPackage("com.tiptech.tipqadatamodel")
                .addProperties(prop)
                .buildSessionFactory();
        logger.log(Level.DEBUG, "SESSION FACTORY HOST IS :"+sessionFactoryHost);
        return sessionFactoryHost;
    }

    public static void destroyConnectionFactories() throws HibernateException {
        sessionFactories.values().forEach((sessionFactoryHost) -> {
            sessionFactoryHost.close();
        });
    }
    
    public static SessionFactory getHostConnectionFactory(AgentInfoDTO agentInfo) {
        SessionFactory response = null;
        
        String sessionFactoryKey = agentInfo.getBusinessUnit() + agentInfo.getMrpType() + agentInfo.getMrpVersion();
        
        if (sessionFactories.containsKey(sessionFactoryKey)) {
            response = sessionFactories.get(sessionFactoryKey);
        }
        /*if(EnumTypes.MRP_TYPE.DELTEK.equals(agentInfo.getMrpType()) && "V8.0".equals(agentInfo.getMrpVersion())) {
            InterfaceProfileToBuDTO interfaceProfile = getHostInterfaceProfile(agentInfo);
            if(interfaceProfile.getDbConnUrl().toLowerCase().contains("ddhybrid")) {
                response = getSessionFactoryForConfiguration(interfaceProfile.getInterfaceDbType(),
                        interfaceProfile.getDbConnUrl(), interfaceProfile.getSchemaName(), interfaceProfile.getSchemaPassword());
            }
        }*/
        
        return response;
    }

    public static InterfaceProfileToBuDTO getHostInterfaceProfile(AgentInfoDTO agentInfo) {
        InterfaceProfileToBuDTO response = null;

        String profileKey = agentInfo.getBusinessUnit() + agentInfo.getMrpType() + agentInfo.getMrpVersion();

        if (interfaceProfilesForERP.containsKey(profileKey)) {
            response = interfaceProfilesForERP.get(profileKey);
        }

        return response;
    }
        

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

    public static String addUserNamePasswordToConnectionUrl(String connectionUrl, String userName, String password) {
        connectionUrl = connectionUrl.endsWith(";") ? connectionUrl : connectionUrl + ";";
        //return connectionUrl + "User=" + userName + ";Password=" + password + ";";
        return connectionUrl + "Password=" + password + ";";
    }
}
