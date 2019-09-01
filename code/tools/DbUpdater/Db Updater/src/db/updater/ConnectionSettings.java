package db.updater;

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
        this.connectionUrl = connectionUrl;
        this.userName = userName;
        this.password = password;
        this.databaseName = databaseName;
        this.databaseType = databaseType;
    }

//    public ConnectionSettings(String connectionUrl, String userName, String password) {
//        this.userName = userName;
//        this.password = password;
//        this.connectionUrl = connectionUrl;
//    }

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
}
