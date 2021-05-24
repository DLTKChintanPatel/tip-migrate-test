// LINT_TAG A0B84D348CD6E7A62C890592B7CE6909873B8A716970CA11325FEADE1512A21B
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
