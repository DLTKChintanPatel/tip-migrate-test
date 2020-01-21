package com.tiptech.dbupdaterapplication;

public class Settings {
    public static int WINDOW_WIDTH = 500;
    public static int WINDOW_HEIGHT = 500;
    public static String directory = System.getProperty("user.dir");
    public static String os = System.getProperty("os.name").toLowerCase();
    
    public static enum InputFieldPlaceHolders {
        DATABASE_NAME("Database Name"),
        CONNECTION_URL_ORACLE("host:port:sid"),
        CONNECTION_URL_MSSQL("host[\\InstanceName]"),
        USERNAME("Username"),
        PASSWORD("Password"),
        DATABASE_USERNAME("sys dba user"),
        DATABASE_PASSWORD("sys dba password");
        
        private final String value;
        
        private InputFieldPlaceHolders(String value) {
            this.value = value;
        }
        
        public String getValue() {
            return value;
        }
    }
}
