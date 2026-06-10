// LINT_TAG A80A7AA347B455B76B698967DD96B134C877B68C52BDB833C9F6418EA003DCC2
package com.tiptech.util;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dbupdaterapplication.DatabaseConnection;
import org.hibernate.SessionFactory;
import org.hibernate.boot.MetadataSources;
import org.hibernate.boot.registry.StandardServiceRegistry;
import org.hibernate.boot.registry.StandardServiceRegistryBuilder;
import org.hibernate.cfg.Configuration;

import java.sql.Connection;
import java.util.Properties;

public class GetSessionFactoryForConfiguration {
    public SessionFactory getSessionFactoryForConfiguration(ConnectionSettings connectionSettings) {
        Properties prop = new Properties();
        String dialect = null;
        String driverClass = null;
        String connectionUrl = null;
        if ("oracle".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipOracleDialect";
            driverClass = "oracle.jdbc.driver.OracleDriver";
            connectionUrl = DatabaseConnection.getOracleConnectionUrlForConvertRiResult(connectionSettings);
        } else if ("mssql".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipSqlServerDialect";
            driverClass = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
            connectionUrl = DatabaseConnection.getMSSQLConnectionUrlForExternalUpdates(connectionSettings);
        } else {
            throw new IllegalArgumentException("dbType must be Oracle or MSSQL");
        }
        prop.setProperty("hibernate.dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.username", connectionSettings.getUserName());
        prop.setProperty("hibernate.connection.password", connectionSettings.getPassword());
        System.setProperty("com.sun.xml.bind.v2.bytecode.ClassTailor.noOptimize", "true");

        prop.setProperty("hibernate.connection.isolation", String.valueOf(Connection.TRANSACTION_SERIALIZABLE));

        StandardServiceRegistry registry = new StandardServiceRegistryBuilder()
                .configure("hibernate.cfg.xml").applySettings(prop) // configures settings from hibernate.cfg.xml
                .build();
        SessionFactory sessionFactoryHost = new MetadataSources( registry ).buildMetadata().buildSessionFactory();
        return sessionFactoryHost;
    }

    public SessionFactory getSessionFactoryForReadCommittedConfiguration(ConnectionSettings connectionSettings) {
        Properties prop = new Properties();
        String dialect = null;
        String driverClass = null;
        String connectionUrl = null;
        if ("oracle".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipOracleDialect";
            driverClass = "oracle.jdbc.driver.OracleDriver";
            connectionUrl = DatabaseConnection.getOracleConnectionUrlForConvertRiResult(connectionSettings);
        } else if ("mssql".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipSqlServerDialect";
            driverClass = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
            connectionUrl = DatabaseConnection.getMSSQLConnectionUrlForExternalUpdates(connectionSettings);
        } else {
            throw new IllegalArgumentException("dbType must be Oracle or MSSQL");
        }
        prop.setProperty("hibernate.dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.username", connectionSettings.getUserName());
        prop.setProperty("hibernate.connection.password", connectionSettings.getPassword());
        System.setProperty("com.sun.xml.bind.v2.bytecode.ClassTailor.noOptimize", "true");

        prop.setProperty("hibernate.connection.isolation", String.valueOf(Connection.TRANSACTION_READ_COMMITTED));

        StandardServiceRegistry registry = new StandardServiceRegistryBuilder()
                .configure("hibernate.cfg.xml").applySettings(prop) // configures settings from hibernate.cfg.xml
                .build();
        SessionFactory sessionFactoryHost = new MetadataSources( registry ).buildMetadata().buildSessionFactory();
        return sessionFactoryHost;
    }
}
