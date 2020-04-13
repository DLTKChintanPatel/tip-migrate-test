// LINT_TAG 928E5E249125440ADE3B9BB2C0A97B22D9FBA43AF41DE0FEA6CF1DDCA5A7F6C4
package com.tiptech.cleandbtool.dto;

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
