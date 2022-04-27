package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.controllers.LogDetailForPartNumberCleanup;
import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.repositories.DatabaseConnectionRepository;
import com.tiptech.cleandbtool.utils.Log;
import com.tiptech.cleandbtool.utils.StringUtils;

import java.sql.Connection;

public class ConnectToDatabaseService {

    DatabaseConnectionRepository databaseConnection;

    public String testConnection(ConnectionSettings connectionSettings) {
        String validationString = validateConnectionFields(connectionSettings);
        if (StringUtils.isNullorEmpty(validationString)) {
            try {
                Connection connection = databaseConnection.makeConnection(connectionSettings);
                connection.close();
                return "Connection successful";
            } catch (Exception e) {
                return e.getMessage();
            }
        } else {
            return validationString + " cannot be empty";
        }
    }

    public String saveConnection(ConnectionSettings connectionSettings) {
        String testConnectionMessage = testConnection(connectionSettings);
        if ("Connection successful".equals(testConnectionMessage)) {
            try {
                databaseConnection.saveConnection(connectionSettings);
                LogDetailForPartNumberCleanup.appendLog("Connection saved successfully to Database: " + connectionSettings.getDatabaseName());
                return "Connection saved successfully.";
            } catch (Exception e) {
                return e.getMessage();
            }
        } else {
            return testConnectionMessage;
        }
    }

    public ConnectionSettings checkConnection() {
        ConnectionSettings connectionSettings = databaseConnection.generateConnection();
        if (connectionSettings != null) {
            String testConnectionMessage = testConnection(connectionSettings);
            if ("Connection successful".equals(testConnectionMessage)) {
                return connectionSettings;
            } else {
                return null;
            }
        } else {
            return null;
        }
    }

    public String validateConnectionFields(ConnectionSettings connectionSettings) {
        String nullField = "";
        if (StringUtils.isNullorEmpty((connectionSettings.getConnectionUrl()))) {
            nullField = "Connection Url";
        } else if (StringUtils.isNullorEmpty(connectionSettings.getDatabaseName())) {
            nullField = Enums.DATABASE_TYPE.ORACLE.equals(connectionSettings.getDatabaseType()) ? "Schema Name" : "Database Name";
        } else if (StringUtils.isNullorEmpty(connectionSettings.getUserName())) {
            nullField = "User Name";
        } else if (StringUtils.isNullorEmpty(connectionSettings.getPassword())) {
            nullField = "Password";
        }
        return nullField;
    }
}
