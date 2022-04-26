package com.tiptech.cleandbtool.entities;

import javafx.collections.FXCollections;
import javafx.collections.ObservableList;

import java.util.ArrayList;
import java.util.List;

public class Settings {
    public static int WINDOW_WIDTH = 900;
    public static int WINDOW_HEIGHT = 800;
    public static final boolean SHOW_SQL_LOG = true;
    public static final boolean IS_CSV_WITH_HEADER = true;
    public static final double SCALE_VALUE = 0.8;
    public static final double RING_WIDTH = 25;
    public static final double INNER_CIRCLE_RADIUS = 90;
    public static String directory = "";
    public static String directoryOfIniForDataConvTab = "";
    public static List<String> directoryOfCSVFilesForDataConvTab = new ArrayList<>();
    public static String os = System.getProperty("os.name").toLowerCase();
    public static String currentProcessedModule = "";
    public static ObservableList<String> businessUnitListInSavedDB = FXCollections.observableArrayList();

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
