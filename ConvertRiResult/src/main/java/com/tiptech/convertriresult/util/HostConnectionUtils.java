// LINT_TAG 4CF1928C1E4539815886E2457776ED11AC2417B6597E6C181A769DF69369FC2D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.convertriresult.util;


import java.util.HashMap;
import java.util.Map;
import java.util.Properties;
import org.hibernate.HibernateException;
import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

/**
 *
 * @author mob
 */
//@Scope("singleton")
public final class HostConnectionUtils {
    
    public static Map<String, SessionFactory> sessionFactories = new HashMap<>();

    public static SessionFactory getSessionFactoryForConfiguration(String dbType, String connectionUrl, String userName, String password) {
        Properties prop = new Properties();
        String dialect = null;
        String driverClass = null;

        if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipERPOracleDialect";
            driverClass = "oracle.jdbc.driver.OracleDriver";
        } else if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipSqlServerDialect";
            driverClass = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
        }
        prop.setProperty("hibernate.dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.username", userName);
        prop.setProperty("hibernate.connection.password", password);

        SessionFactory sessionFactoryHost = new Configuration()
                .addFile("hibernate.cfg.xml")
                .addProperties(prop)
                .buildSessionFactory();
        return sessionFactoryHost;
    }

    public static void destroyConnectionFactories() throws HibernateException {
        sessionFactories.values().forEach((sessionFactoryHost) -> {
            sessionFactoryHost.close();
        });
    }
    
}
