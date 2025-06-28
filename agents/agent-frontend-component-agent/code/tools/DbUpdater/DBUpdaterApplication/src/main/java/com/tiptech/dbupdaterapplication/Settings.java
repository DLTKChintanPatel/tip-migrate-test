// LINT_TAG FE61EBDD5D4615AA2BC6043F3FD3F894B2667257F18BF0ADECC77E7CDB621115
package com.tiptech.dbupdaterapplication;


public class Settings {
    public static int WINDOW_WIDTH = 500;
    public static int WINDOW_HEIGHT = 500;
    public static String os = System.getProperty("os.name").toLowerCase();
    public static String directory = (Settings.os.contains("linux") ? getCurrentDirectoryForLinux() :
            System.getProperty("user.dir"));
    public static String tipQAWar = "TipQAWeb.war";
    public static String defaultTipQAWarExtractedFolder = "TipQAWeb";
    public static boolean isManualInstall = false;
    public static String currentDirectory = (Settings.os.contains("linux") ? getCurrentDirectoryForLinux() :
            System.getProperty("user.dir"));
    public static enum InputFieldPlaceHolders {
        DATABASE_NAME("Database Name"),
        SCHEMA_NAME("Schema Name"),
        CONNECTION_URL_ORACLE("host:port:sid"),
        CONNECTION_URL_MSSQL("host\\InstanceName[:port]"),
        USERNAME("Username"),
        PASSWORD("Password"),
        DATABASE_USERNAME("System database username"),
        DATABASE_PASSWORD("System database password");
        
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

    private static String getCurrentDirectoryForLinux(){
        String absolutePath = Settings.class.getProtectionDomain().getCodeSource().getLocation().getPath();
        absolutePath = absolutePath.substring(0, absolutePath.lastIndexOf("/"));
        absolutePath = absolutePath.replaceAll("%20"," ");
        return absolutePath;
    }

    //Hibernate hikariCP connection pool settings.
    public static boolean enableHikari = true;

    // Maximum waiting time for a connection from the pool
    public static String hibernateHikariConnectionTimeout = "20000";
    //Minimum number of ideal connections in the pool
    public static String hibernateHikariMinimumIdle = "10";
    //Maximum number of actual connection in the pool
    public static String hibernateHikariMaximumPoolSize = "250";
    //Maximum time that a connection is allowed to sit ideal in the pool
    public static String hibernateHikariIdleTimeout = "300000";


    public static String ORACLE_SERVER_OUTPUT_SQL = "set serveroutput on;";
    public static String triggerSavedFileName = "triggers.txt";
}
