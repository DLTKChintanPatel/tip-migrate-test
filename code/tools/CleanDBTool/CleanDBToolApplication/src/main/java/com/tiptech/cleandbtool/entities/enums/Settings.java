// LINT_TAG 5655E5063456F427FC410F5387AEAA5E91AD467C2ED57723B11A85D0FBD2F233
package com.tiptech.cleandbtool.entities.enums;

public class Settings {
    public static int WINDOW_WIDTH = 500;
    public static int WINDOW_HEIGHT = 500;
    public static String directory = System.getProperty("user.dir");
    public static String os = System.getProperty("os.name").toLowerCase();
    public static String showSqlLog = "true";
    public static String currentProcessedModule = "";
    
    public static enum InputFieldPlaceHolders {
        DATABASE_NAME("Database Name"),
        CONNECTION_URL_ORACLE("host:port:sid"),
        CONNECTION_URL_MSSQL("host[\\InstanceName][:port]"),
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

    public static enum ErrorMessage {
        PERMISSION_ERROR_WINDOWS("This application does not have READ permission in TipQA directory" +
                "\n Please follow these step:\n" +
                "1) Open cmd in administrator mode\n" +
                "2) Run \"java -jar DB-Updater.jar\" command in cmd"),
        PERMISSION_ERROR_LINUX("This application does not have READ permission in TipQA directory" +
                "\n Please follow these step:\n" +
                "1) Open terminal\n" +
                "2) Run \"sudo java -jar DB-Updater.jar\" command in terminal");
        private final String value;

        private ErrorMessage(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }
}
