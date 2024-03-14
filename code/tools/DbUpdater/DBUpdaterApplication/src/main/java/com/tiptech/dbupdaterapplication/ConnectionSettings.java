// LINT_TAG 39BA885DAC90130443FC1CE041792014D7F1B20B9A4CDAE26C8B731CA23E87BA
package com.tiptech.dbupdaterapplication;

import java.io.Serializable;

public class ConnectionSettings implements Serializable {
    private String connectionUrl;
    private String userName;
    private String password;
    private String databaseName;
    private String databaseType;

    public ConnectionSettings() {
    }

    public ConnectionSettings(String connectionUrl, String userName, String password, String databaseName, String databaseType) {
        if(connectionUrl.contains("jdbc:sqlserver://")) {
            connectionUrl = connectionUrl.replace("jdbc:sqlserver://","");
        } else if(connectionUrl.contains("jdbc:oracle:thin:@")) {
            connectionUrl = connectionUrl.replace("jdbc:oracle:thin:@","");
        }
        this.connectionUrl = connectionUrl;
        this.userName = userName;
        this.password = password;
        this.databaseName = databaseName;
        this.databaseType = databaseType;
    }
    

    public String getConnectionUrl() {
        return connectionUrl;
    }

    public String getUserName() {
        return userName;
    }

    public String getPassword() {
        return password;
    }

    public String getDatabaseName() {
        return databaseName;
    }

    public String getDatabaseType() {
        return databaseType;
    }

    public void setDatabaseName(String databaseName) {
        this.databaseName = databaseName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
