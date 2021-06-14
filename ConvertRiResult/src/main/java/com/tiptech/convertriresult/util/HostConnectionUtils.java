// LINT_TAG 29643A2B8D0D8EEB69755789A611845CE712F21DE8473FD02D7552D2089A612D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.convertriresult.util;

import java.util.Properties;
import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

/**
 *
 * @author mob
 */
//@Scope("singleton")
public final class HostConnectionUtils {

    public static SessionFactory getSessionFactoryForConfiguration(String dbType, String connectionUrl, String userName, String password) {
        Properties prop = new Properties();
        String dialect = null;
        String driverClass = null;

        if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())) {
            dialect = "com.tiptech.convertriresult.util.TipOracleDialect";
            driverClass = "oracle.jdbc.driver.OracleDriver";
        } else if (dbType.equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())) {
            dialect = "com.tiptech.convertriresult.util.TipSqlServerDialect";
            driverClass = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
        } else {
            throw new IllegalArgumentException("dbType must be Oracle or MSSQL");
        }
        prop.setProperty("hibernate.dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.username", userName);
        prop.setProperty("hibernate.connection.password", password);

        SessionFactory sessionFactoryHost = new Configuration()
                .addResource("hibernate.cfg.xml")
                .addProperties(prop)
                .configure()
                .buildSessionFactory();
        return sessionFactoryHost;
    }
}
