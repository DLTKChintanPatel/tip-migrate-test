// LINT_TAG B809B1344B53FB76AB5EEC98E04DEBC5E9CBB5F007543A6D37BD8855AB4AD585
package com.tiptech.dbupdaterapplication;

import com.tiptech.convertriresult.main.ConvertRiResult;
import com.tiptech.dbupdaterapplication.entities.CommandLineParameter;
import com.tiptech.dbupdaterapplication.entities.NotificationMessages;

import com.tiptech.dbupdaterapplication.util.SqlSecurityUtil;
import com.tiptech.migratesrattachment.MigrateSrAttachmentUtil;
import com.tiptech.synctoolusage.SyncRiToolUsage;
import com.tiptech.tipqadatamodel.util.TipCryptoUtil;
import com.tiptech.tmpersonnelmaster.TmPersonnelMasterUtil;
import com.tiptech.updateamtypeuiconfig.ConvertAmTypeUiconfigResult;
import com.tiptech.updatedelaymin.UpdateDelayMin;
import com.tiptech.updatenctype.NcTypeUtil;
import org.apache.commons.lang.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.boot.MetadataSources;
import org.hibernate.boot.registry.StandardServiceRegistry;
import org.hibernate.boot.registry.StandardServiceRegistryBuilder;
import org.hibernate.query.NativeQuery;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.OutputStreamWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Properties;
import java.util.TimeZone;



import static java.util.Objects.isNull;


public class DatabaseConnection {

    public static final String TYPE_ORACLE = "oracle";
    public static final String TYPE_MSSQL = "mssql";
    public static final String CONVERT_RI_RESULT_JAR = "ConvertRiResult.jar";
    public static String severTimeZoneId = TimeZone.getDefault().getID();
    private static boolean checkConnectionFromDeployedCredential = true;
    public static boolean isProcessCompletedWithError = false;
    private static SessionFactory cachedSessionFactory = null;
    private static String cachedSessionFactoryKey = null;

    public static ResultSet executeSql(Connection connection, String sql) throws SQLException {
        Statement stmt = connection.createStatement();
        ResultSet resultSet = stmt.executeQuery(sql);
        return resultSet;
    }

    public static void runSql(Connection connection, String sql) throws SQLException {
        Statement stmt = connection.createStatement();
        stmt.execute(sql);
    }

    public static void runAndCloseSql(Connection connection, String sql) throws SQLException {
        Statement stmt = connection.createStatement();
        stmt.execute(sql);
        stmt.close();
    }

    public static void saveConnection(ConnectionSettings connectionSettings) throws Exception {

        checkConnectionFromDeployedCredential = false;
        String appDataFolder = Utils.getAppdataDirectory();
        String fileName ;
        if(Settings.os.contains("linux")) {
            fileName = appDataFolder+"/connection.inf";
        } else {
            fileName = appDataFolder+"\\connection.inf";
        }
        ObjectOutputStream outputStream = new ObjectOutputStream(new FileOutputStream(fileName));
        outputStream.writeObject(connectionSettings);
        outputStream.close();
    }

    public static ConnectionSettings generateConnection() {
        try {
            ConnectionSettings connectionSettings = null;
            if (checkConnectionFromDeployedCredential) {
                connectionSettings = getConnectionSettingsFromDeployedDb();
            }
            if (connectionSettings == null) {
                connectionSettings = getConnectionSettingsFromConnectionFile();
            }
            return connectionSettings;
        } catch (Exception e) {
            System.out.println(e.getMessage());
             return null;
        }
    }

    public static Connection makeConnection (ConnectionSettings connectionSettings) throws Exception {
        if(connectionSettings == null) {
            throw new Exception("no connection");
        }
        String dataBaseType = connectionSettings.getDatabaseType();
        String connectionUrl = connectionSettings.getConnectionUrl();
        String userName = connectionSettings.getUserName();
        String password = connectionSettings.getPassword();
        if(!isNull(connectionSettings.getDatabaseName()) && !connectionSettings.getDatabaseName().isEmpty() && "mssql".equalsIgnoreCase(dataBaseType)) {
            connectionUrl += ";databaseName=" + connectionSettings.getDatabaseName();
        }

        if("ORACLE".equalsIgnoreCase(dataBaseType)) {
            Class.forName("oracle.jdbc.driver.OracleDriver");
            if(!connectionUrl.contains("jdbc:oracle:thin:@")) {
                connectionUrl = "jdbc:oracle:thin:@" + connectionUrl;
            }
        } else {
            Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver");
            if(!connectionUrl.contains("jdbc:sqlserver://")) {
                connectionUrl = "jdbc:sqlserver://" + connectionUrl;
            }
            connectionUrl = connectionUrl + ";encrypt=false;";
        }
        Connection connection = DriverManager.getConnection(connectionUrl,userName,password);
        return  connection;
    }

    public static void runSQLScripts(ConnectionSettings connectionSettings,String databaseType, String directoryName, DbUpdaterSwingWorker swingWorker) throws  Exception {
        if(connectionSettings == null) {
            return;
        }
        String serverName = getServerNameFromConnectionSettings(databaseType, connectionSettings);

        String currentDirectory = Settings.directory;
        String folderPath = currentDirectory + File.separator + "WEB-INF"+ File.separator + "database_scripts" + File.separator + directoryName;

        if("oracle".equalsIgnoreCase(databaseType)) {
            folderPath+= File.separator +"oracle";
        } else {
            folderPath+= File.separator +"sqlserver";
        }

        File folder = new File(folderPath);
        File[] listOfFiles = folder.listFiles();
        Arrays.sort(listOfFiles);

        if(!folder.exists()) {
            throw new Exception("Directory Not Found: " + folderPath);
        }
        if(listOfFiles == null) {
            return;
        }

        int counter = 0;


        Log.appendLog("Running SQL  Scripts from "+ folderPath+" \n");

        if (!"OtherScripts".equals(directoryName)) {
            String updateSqlPrepFilePath  = folderPath + File.separator +"update_prep.sql";

            File updatePrepSqlFile = new File(updateSqlPrepFilePath);
            if(updatePrepSqlFile.exists()) {
                runSQLFile(connectionSettings, serverName, updatePrepSqlFile);
            } else {
                Log.appendLog("Unable to execute the update prep SQL file : "+ updatePrepSqlFile.getAbsolutePath()+" \n");
            }
        }

        long startTime = System.nanoTime();
        if("Update".equals(directoryName)) {
            counter += processPreUpdateSQL(connectionSettings, serverName, folderPath, listOfFiles.length, swingWorker);
        } else {
            MainMenu.initiateProgressBar(listOfFiles.length);
        }

        TmPersonnelMasterUtil tmPersonnelMasterUtil = new TmPersonnelMasterUtil();
        UpdateDelayMin delayMin = new UpdateDelayMin();
        MigrateSrAttachmentUtil migrateSrAttachmentUtil = new MigrateSrAttachmentUtil();
        for(File file : listOfFiles) {
            if (file.isFile()) {
                if ((file.getName().contains("211119a") && "Update".equals(directoryName))) {
                    executeAMTypeUIConfigRecords(file, directoryName, connectionSettings);
                }
                if (file.getName().contains("221219b") && "Update".equals(directoryName)
                        && duplicatePersonnelIdExists(connectionSettings,tmPersonnelMasterUtil)) {
                    Log.appendLog(tmPersonnelMasterUtil.getDuplicatePersonnelIdWarningMessage(file.getName()));
                    isProcessCompletedWithError = true;
                    continue;
                }

                if (file.getName().contains("o240328b") && "Update".equals(directoryName)
                        && duplicatePersonnelIdExistsInTMPersonnel(connectionSettings,tmPersonnelMasterUtil)) {
                    Log.appendLog(tmPersonnelMasterUtil.getCaseSensitiveDuplicatePersonnelIdWarningMessage(file.getName()));
                    isProcessCompletedWithError = true;
                    continue;
                }

                if (file.getName().contains("240619b") && "Update".equals(directoryName)) {
                    try{
                        String getOmittedFileName;
                        getOmittedFileName = file.getName().substring(0, file.getName().length() - 4);
                        if (isFileAlreadyExecuted(getOmittedFileName, connectionSettings)) {
                            Log.appendLog(file.getName() + " : Skipped");
                            System.out.println(file.getName() + " : Skipped");
                            continue;
                        }

                        if ("oracle".equalsIgnoreCase(databaseType)) {
                            getOmittedFileName = "o200327b";
                        } else {
                            getOmittedFileName = "m200327b";
                        }
                        // checking if previous migration script is executed or not
                        if (isFileAlreadyExecuted(getOmittedFileName, connectionSettings)) {
                            /*
                            // checking if the previous migration script successfully migrate attachments to SR_CRIT table
                            // if sr_crit table has pre-existing records, that's mean that the migration script executed but not migrate attachments to SR_CRIT table
                            */
                            if (!isAttachmentExistsInSrCritBeforeMigration(connectionSettings, migrateSrAttachmentUtil)) {
                                transferAttachmentsAfterMigration(connectionSettings, migrateSrAttachmentUtil);
                            }
                        } else {
                            executeSRAttachmentMigration(connectionSettings, migrateSrAttachmentUtil);
                        }
                    } catch (Exception e) {
                        Log.appendLog("Error occurred while executing sql file "+file.getName()+ ": "+ e.getMessage(), e);
                        e.printStackTrace();
                        continue;
                    }
                }

                if ((file.getName().contains("250318a") && "Update".equals(directoryName))) {
                    try {
                        if (!isFileAlreadyExecuted(file.getName().substring(0, file.getName().length() - 4), connectionSettings)) {
                            migrateMbuNcTypesToCbu(connectionSettings);
                        }
                    } catch (Exception exception) {
                        Log.appendLog("Error occurred while executing sql file " + file.getName() + ": "
                                + exception.getMessage(), exception);
                        exception.printStackTrace();
                        continue;
                    }
                }

                if((file.getName().contains("250325a") && "Update".equals(directoryName))) {
                    try {
                        syncGtMasterTooUsageFromRiToolUsage(connectionSettings, file.getName());
                    } catch (Exception exception) {
                        Log.appendLog("Error occurred while executing sql file " + file.getName() + ": "
                                + exception.getMessage(), exception);
                        exception.printStackTrace();
                        continue;
                    }
                }

                runSQLFile(connectionSettings, serverName, file);
                counter ++;
                swingWorker.publish(counter);
            }
        }

        if("Update".equals(directoryName)) {
            delayMin.updateDelayMin(connectionSettings);
            executeConvertRiResult(connectionSettings);
        }

        long endTime = System.nanoTime();

        calculateTotalTimeConsumption(startTime, endTime);

        Log.appendLog("Done");
        MainMenu.completeProgressBar();
    }

    public static int processPreUpdateSQL(ConnectionSettings connectionSettings, String serverName, String folderPath, int updateFolderSQLCount, DbUpdaterSwingWorker swingWorker) throws Exception {
        folderPath += File.separator + "pre_update_sql";
        File folder = new File(folderPath);
        File[] listOfFiles = folder.listFiles();
        if(listOfFiles == null || listOfFiles.length == 0) {
            return 0;
        }
        Arrays.sort(listOfFiles);
        MainMenu.initiateProgressBar(listOfFiles.length + updateFolderSQLCount);
        int counter = 0;
        Log.appendLog("Running SQL  Scripts from "+ folderPath + " \n");
        for(File file : listOfFiles) {
            if (file.isFile()) {
                runSQLFile(connectionSettings, serverName, file);
                counter ++;
                swingWorker.publish(counter);
            }
        }
        Log.appendLog("Completed SQL  Scripts from "+ folderPath + " \n");
        return counter;
    }


    public static void executeAMTypeUIConfigRecords(File file, String directoryName, ConnectionSettings connectionSettings) throws Exception {
        String fileName = file.getName();
        try {
            new ConvertAmTypeUiconfigResult().convertAmTypeResult(connectionSettings, fileName.substring(0, fileName.length() - 4));
        } catch (Exception e) {
            Log.appendLog("Error occurred while executing sql file: "+ e.getMessage(), e);
            e.printStackTrace();
            throw e;
        }
    }


    public static void executeConvertRiResult(ConnectionSettings connectionSetting) throws Exception {
        (new ConvertRiResult()).convertRiResult(connectionSetting);
    }

    public static String getMSSQLConnectionUrlForExternalUpdates(ConnectionSettings connectionSettings) {
        String connectionUrl = connectionSettings.getConnectionUrl().replace("jdbc:sqlserver://","");
        String port = null;
        String instanceName = null;
        String databaseName = connectionSettings.getDatabaseName();
        String[] parts = connectionUrl.split(";");
        String[] portParts = parts[0].split(":");
        if(portParts.length > 1) {
            port = portParts[1].trim();
        }
        for(int i = 1; i < parts.length; i++) {
            String[] parameterParts = parts[i].split("=");
            if(parameterParts.length == 2) {
                String parameter = parameterParts[0].trim();
                String argument = parameterParts[1].trim();
                if("instanceName".equals(parameter)) {
                    instanceName = argument;
                } else if("databaseName".equals(parameter)) {
                    databaseName = argument;
                }
            }
        }
        connectionUrl = "jdbc:sqlserver://" + portParts[0].trim();
        if(!isNull(instanceName)) {
            connectionUrl = connectionUrl + "\\" + instanceName;
        }
        if(!isNull(port)) {
            connectionUrl = connectionUrl + ":" + port;
        }
        if(!isNull(databaseName)) {
            connectionUrl = connectionUrl + ";databaseName=" + databaseName;
        }
        connectionUrl = connectionUrl + ";encrypt=false;";
        return connectionUrl;
    }

    public static String getOracleConnectionUrlForConvertRiResult(ConnectionSettings connectionSettings) {
        String connectionUrl = connectionSettings.getConnectionUrl();
        if(!connectionUrl.contains("jdbc:oracle:thin:@")) {
            connectionUrl = "jdbc:oracle:thin:@" + connectionUrl;
        }
        return connectionUrl;
    }

    public static String getServerNameFromConnectionSettings(String databaseType,
                                                             ConnectionSettings connectionSettings) {
        String serverName = null;
        if("mssql".equalsIgnoreCase(databaseType)) {
            String connectionString = connectionSettings.getConnectionUrl();
            connectionString = connectionString.replace("jdbc:sqlserver://","");

            if(connectionString.contains("databaseName")) {
                connectionString = connectionString.split(";databaseName")[0];
            }

            String [] connectionUrl = connectionString.split(";instanceName=");
            serverName = connectionSettings.getConnectionUrl();

            if (connectionUrl.length == 2) {
                serverName = connectionUrl[0] + "\\" + connectionUrl[1];
            }

            if(Settings.os.toLowerCase().contains("linux")) {
                serverName = serverName.replace("\\", "\\\\");
            }
        } else {
            String connectionUrl = connectionSettings.getConnectionUrl();
            if(!connectionUrl.contains("jdbc:oracle:thin:@")) {
                connectionUrl = "jdbc:oracle:thin:@" + connectionUrl;
            }
            String[] splittedConnectionUrl = connectionUrl.split(":");
            serverName = "" + splittedConnectionUrl[3].substring(1);
            if (splittedConnectionUrl.length >= 5) {
                serverName += ":" + splittedConnectionUrl[4];
            }
            if(splittedConnectionUrl.length == 6) {
                serverName+= "/" + splittedConnectionUrl[5];
            }
        }
        return serverName;
    }

    public static void runSQLFile(ConnectionSettings connectionSettings,
                                  String serverName, File file) throws Exception {
        ProcessBuilder processBuilder = new ProcessBuilder();
        String serverNameSQL = serverName.replace(";encrypt=false;", "");
        String sqlCommand;
        Process proc;
        boolean isMsSQL = connectionSettings.getDatabaseType().equalsIgnoreCase("mssql");
        try {
            String fileName = file.getName();
            if("m220722b.sql".equals(fileName) || "o220722b.sql".equals(fileName)) {
                String getOmittedFileName = fileName.substring(0, fileName.length() - 4);
                if(isFileAlreadyExecuted(getOmittedFileName, connectionSettings)) {
                    Log.appendLog(file.getName() + " : Skipped");
                    System.out.println(file.getName() + " : Skipped");
                    return;
                }
            }
            
            // Validate file path to prevent command injection attacks
            try {
                SqlSecurityUtil.validateFilePath(file.getAbsolutePath());
            } catch (Exception e) {
                String errorMessage = "Security validation failed for file: " + file.getName() + " - " + e.getMessage();
                Log.appendLog(errorMessage);
                isProcessCompletedWithError = true;
                throw new Exception(errorMessage, e);
            }

            // Build command arguments as a list (no shell interpretation)
            // This fixes Bug 2550222: Passwords with special characters (&, |, ;, $, etc.)
            // were breaking when passed through cmd.exe or bash shell
            List<String> commandArgs = new ArrayList<>();

            if(isMsSQL) {
                // MSSQL: Build sqlcmd command with separate arguments
                commandArgs.add("sqlcmd");
                commandArgs.add("-S");
                commandArgs.add(serverNameSQL);
                commandArgs.add("-U");
                commandArgs.add(connectionSettings.getUserName());
                commandArgs.add("-P");
                commandArgs.add(connectionSettings.getPassword());  // Now safe with special chars!
                commandArgs.add("-d");
                commandArgs.add(connectionSettings.getDatabaseName());

                // Special handling for m210902b.sql with timeZoneId variable
                if (file.getName().equals("m210902b.sql")) {
                    commandArgs.add("-v");
                    commandArgs.add("timeZoneId=" + severTimeZoneId);
                }

                commandArgs.add("-i");
                commandArgs.add(file.getAbsolutePath());
                commandArgs.add("-I");
                commandArgs.add("-b");
                commandArgs.add("-r");

                //Log.appendLog("DB connection string: sqlcmd -S " + serverNameSQL + " -U " + connectionSettings.getUserName() + " -d " + connectionSettings.getDatabaseName());
            } else {
                // Oracle: Build sqlplus command with separate arguments
                // Note: sqlplus requires username/password@host as a single connect string argument
                commandArgs.add("sqlplus");
                commandArgs.add("-S");
                commandArgs.add(connectionSettings.getUserName() + "/" +
                               connectionSettings.getPassword() + "@" + serverName);

                //Log.appendLog("DB connection string: sqlplus -S " + connectionSettings.getUserName() + "/<password>@" + serverName);
            }

            //Log.appendLog("About to establish DB connection");
            // Pass arguments directly to ProcessBuilder (NO shell wrapper!)
            // This prevents shell from interpreting special characters in passwords
            processBuilder.command(commandArgs);
            //Log.appendLog("Done establishing DB connection");
            proc = processBuilder.start();
            BufferedReader stdInput = new BufferedReader(new InputStreamReader(proc.getInputStream()));
            BufferedReader stdError = new BufferedReader(new InputStreamReader(proc.getErrorStream()));
            //BufferedReader stdOutPut = new BufferedReader(new InputStreamReader(proc.getOutputStream()));
            String s = null;

            if(!isMsSQL){
                if (file.getName().equals("o210902b.sql")) {
                    CommandLineParameter commandLineParameter = new CommandLineParameter(
                            "timeZoneId",
                            "varchar2(35)",
                            severTimeZoneId
                    );
                    executeOracleScriptWithServerOutputAndParaMeters(proc, file, commandLineParameter);
                } else {
                    //Log.appendLog("About to executeOracleScriptWithServerOutput ");
                    executeOracleScriptWithServerOutput(proc, file);
                }
            }

            try {
                String fullOutputString = fileName + ": ";
                boolean isErrorInInputStream = false;
                while ((s = stdInput.readLine()) != null) {
                    fullOutputString = fullOutputString + s + " ";
                    if (s.toLowerCase().contains("skipped")) {
                        Log.appendLog(file.getName() + " : Skipped");
                        System.out.println(file.getName() + " : Skipped");
                        break;
                    } else if (s.toLowerCase().contains("error")) {
                        if (!isErrorInInputStream) {
                            isErrorInInputStream = true;
                            isProcessCompletedWithError = true;
                            Log.appendLog(file.getName() + "-" + s + ": INPUT Stream Error");
                            System.out.println(file.getName() + "-" + s + ": INPUT Stream Error");
                        }
                    } else if (s.toLowerCase().contains("execute")) {
                        String message = NotificationMessages.getMessageByFileName(file.getName());
                        if (!message.trim().isEmpty()) {
                            Notifications.addNotification(message);
                        }
                        Log.appendLog(file.getName() + ": Executing");
                        System.out.println(file.getName() + ": Executing");
                    }
                }
                if (isErrorInInputStream) {
                    Log.appendLog(fullOutputString);
                }
                System.out.println(fullOutputString);
            } catch (Throwable ex) {
                Log.appendLog("Error in Input stream while executing sql file: "+ ex.getMessage(), ex);
                ex.printStackTrace();
            }

            try {
                boolean isErrorInErrorStream = false;
                StringBuilder errorBuilder = new StringBuilder();
                while ((s = stdError.readLine()) != null) {
                    if(!s.isEmpty()) {
                        isErrorInErrorStream = true;
                        isProcessCompletedWithError = true;
                        String message = file.getName() + "-" +s +": Error";
                        Log.appendLog(message);
                        errorBuilder.append(message);
                    }
                }
                if(isErrorInErrorStream) {
                    Log.appendLog("Errors in error stream : "+ errorBuilder.toString());
                }
            } catch (Throwable ex) {
                Log.appendLog("Errors in error stream  while executing sql file: "+ ex.getMessage(), ex);
                ex.printStackTrace();
            }

            /*try {
                boolean isTextInOutputStream = false;
                StringBuilder outputBuilder = new StringBuilder();
                while ((s = stdOutPut.readLine()) != null) {
                    if(!s.isEmpty()) {
                        isTextInOutputStream = true;
                        String message = file.getName() + "-" +s +": OUTPUT";
                        Log.appendLog(message);
                        outputBuilder.append(message);
                    }
                }
                if(isTextInOutputStream) {
                    Log.appendLog("Output stream details : "+ outputBuilder.toString());
                }
            } catch (Throwable ex) {
                Log.appendLog("Error occurred while executing sql file: "+ ex.getMessage(), ex);
                ex.printStackTrace();
            }*/

        } catch (Exception e) {
            Log.appendLog("Error occurred while executing sql file: "+ e.getMessage(), e);
            e.printStackTrace();
            throw e;
        }
    }

    public static ResultSet runSqlQuery(Connection connection, String sql) throws SQLException {
        Statement stmt = connection.createStatement();
        return  stmt.executeQuery(sql);
    }

    public static SessionFactory getSessionFactoryConfigurationForDBCreate(ConnectionSettings connectionSettings) throws Exception {
        if(connectionSettings == null) {
            throw new Exception("no connection");
        }

        Properties prop = new Properties();

        String dialect = null;
        String driverClass = null;
        String dbType = connectionSettings.getDatabaseType();
        String connectionUrl = connectionSettings.getConnectionUrl();
        String userName = connectionSettings.getUserName();
        String password = connectionSettings.getPassword();
        String databaseName = connectionSettings.getDatabaseName();

        if("ORACLE".equalsIgnoreCase(dbType)) {
            dialect = "org.hibernate.dialect.OracleDialect";
            driverClass = "oracle.jdbc.driver.OracleDriver";
            if(!connectionUrl.contains("jdbc:oracle:thin:@")) {
                connectionUrl = "jdbc:oracle:thin:@" + connectionUrl;
            }
        } else {
            dialect = "org.hibernate.dialect.SQLServerDialect";
            driverClass = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
            if(!connectionUrl.contains("jdbc:sqlserver://")) {
                connectionUrl = "jdbc:sqlserver://" + connectionUrl + ";databaseName=" + databaseName + ";encrypt=false;";
            }
        }

        prop.setProperty("hibernate.hbm2ddl.auto", "create");
        prop.setProperty("hibernate.show_sql", "false");
        prop.setProperty("dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.username", userName);
        prop.setProperty("hibernate.connection.password", password);

        if(Settings.enableHikari){
            prop.setProperty("hibernate.connection.provider_class", "org.hibernate.hikaricp.internal.HikariCPConnectionProvider");
            prop.setProperty("hibernate.hikari.connectionTimeout", Settings.hibernateHikariConnectionTimeout);
            prop.setProperty("hibernate.hikari.minimumIdle", Settings.hibernateHikariMinimumIdle);
            prop.setProperty("hibernate.hikari.maximumPoolSize", Settings.hibernateHikariMaximumPoolSize);
            prop.setProperty("hibernate.hikari.idleTimeout", Settings.hibernateHikariIdleTimeout);
        }

        System.setProperty("com.sun.xml.bind.v2.bytecode.ClassTailor.noOptimize", "true");

         prop.setProperty("hibernate.connection.isolation", String.valueOf(Connection.TRANSACTION_READ_COMMITTED));

         StandardServiceRegistry registry = new StandardServiceRegistryBuilder()
                .configure("hibernate.cfg.xml").applySettings(prop) // configures settings from hibernate.cfg.xml
                .build();
        SessionFactory sessionFactoryHost = new MetadataSources( registry ).buildMetadata().buildSessionFactory();

        return sessionFactoryHost;
    }

    private static void calculateTotalTimeConsumption(long startTime, long endTime){
        long duration = (endTime - startTime) / 1000000000;
        long hh = duration / 3600;
        duration = duration % 3600;
        long mm = duration / 60;
        long ss = duration % 60;
        String logMsg = "Total Time Consumption:";

        if (hh > 0) {
            logMsg = logMsg.concat(" " + String.valueOf(hh) + "h");
        }
        if (mm > 0) {
            logMsg = logMsg.concat(" " + String.valueOf(mm) + "m");
        }

        logMsg = logMsg.concat(" " + String.valueOf(ss) + "s");

        Log.appendLog(logMsg);
    }

    private static void executeOracleScriptWithServerOutput(Process proc, File file)  throws Exception {
        BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(proc.getOutputStream()));
        writer.newLine();
        writer.write(Settings.ORACLE_SERVER_OUTPUT_SQL);
        writer.newLine();
        writer.flush();

        writer.write("@\"" + file.getAbsolutePath()+"\"");
        writer.newLine();
        writer.flush();
        writer.close();
    }

    private static void executeOracleScriptWithServerOutputAndParaMeters(Process proc, File file, CommandLineParameter parameter)  throws Exception {
        BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(proc.getOutputStream()));
        writer.newLine();
        writer.write(Settings.ORACLE_SERVER_OUTPUT_SQL);
        writer.newLine();
        writer.flush();

        writer.write("var " + parameter.getVariableName() +" " + parameter.getDataType() + ";");
        writer.newLine();
        writer.flush();
        writer.write("exec :" + parameter.getVariableName() + " := '" + parameter.getValue() + "';");
        writer.newLine();
        writer.flush();

        writer.write("@\"" + file.getAbsolutePath()+"\"");
        writer.newLine();
        writer.flush();
        writer.close();
    }

    public static boolean isFileAlreadyExecuted( String fileName , ConnectionSettings connectionSettings) throws Exception {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT COUNT(*) FROM SQL_UPDATE WHERE UPDATE_FILENAME = :fileName and COMPLETED  is not null");
        SessionFactory sessionFactory = getSessionFactoryForDatabaseConnection(connectionSettings);
        Session session = sessionFactory.openSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("fileName", fileName);
        long value = ((Number)query.uniqueResult()).longValue();
        return (value > 0);
    }

    private static SessionFactory getSessionFactoryForDatabaseConnection(ConnectionSettings connectionSettings) {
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

        String cacheKey = connectionUrl + "|" + connectionSettings.getUserName();
        if (cachedSessionFactory != null && cacheKey.equals(cachedSessionFactoryKey)) {
            return cachedSessionFactory;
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
        cachedSessionFactory = new MetadataSources( registry ).buildMetadata().buildSessionFactory();
        cachedSessionFactoryKey = cacheKey;

        return cachedSessionFactory;
    }

    public static boolean duplicatePersonnelIdExists(ConnectionSettings connectionSettings, TmPersonnelMasterUtil tmPersonnelMasterUtil) throws Exception {
        try {
            boolean duplicateExists = tmPersonnelMasterUtil.duplicatePersonnelIdExists(connectionSettings);
            return duplicateExists;
        } catch (Exception e) {
            Log.appendLog("Error occurred while executing sql file: "+ e.getMessage(), e);
            e.printStackTrace();
            throw e;
        }
    }

    public static boolean duplicatePersonnelIdExistsInTMPersonnel(ConnectionSettings connectionSettings, TmPersonnelMasterUtil tmPersonnelMasterUtil) throws Exception {
        try {
            boolean duplicateExists = tmPersonnelMasterUtil.duplicatePersonnelIdExistsInTmPersonnel(connectionSettings);
            return duplicateExists;
        } catch (Exception e) {
            Log.appendLog("Error occurred while executing sql file: "+ e.getMessage(), e);
            e.printStackTrace();
            throw e;
        }
    }

    public static ConnectionSettings getConnectionSettingsFromConnectionFile() throws IOException, ClassNotFoundException {
        String appDataFolder = Utils.getAppdataDirectory();
        String fileName ;
        if(Settings.os.contains("linux")) {
            fileName = appDataFolder+"/connection.inf";
        } else {
            fileName = appDataFolder+"\\connection.inf";
        }
        ObjectInputStream objectInputStream = new ObjectInputStream(new FileInputStream(fileName));
        ConnectionSettings connectionSettings = (ConnectionSettings) objectInputStream.readObject();
        objectInputStream.close();
        return connectionSettings;
    }

    public static ConnectionSettings getConnectionSettingsFromDeployedDb() {
        ConnectionSettings connectionSettings = null;
        StringBuilder debugInfo = new StringBuilder();
        
        try {
            debugInfo.append("=== DEBUG INFO - ").append(new java.util.Date()).append(" ===\n");
            
            // Check environment variable
            String installDir = System.getenv("TIPWEB_INSTALL_DIR");
            debugInfo.append("TIPWEB_INSTALL_DIR: ").append(installDir != null ? installDir : "NULL").append("\n");
            
            if (installDir == null) {
                debugInfo.append("ERROR: TIPWEB_INSTALL_DIR environment variable not set\n");
                writeDebugFile(debugInfo.toString());
                connectionSettings.setDatabaseName("ENV_VAR_NULL");
                return connectionSettings;
            }
            
            // Build file path
            String fileName;
            if (Settings.os.contains("linux")) {
                fileName = installDir + "/apache-tomcat/conf/Catalina/localhost/TipQAWeb.xml";
            } else {
                fileName = installDir + "\\apache-tomcat\\conf\\Catalina\\localhost\\TipQAWeb.xml";
            }
            debugInfo.append("Target file path: ").append(fileName).append("\n");
            
            // Check if file exists
            File xmlfile = new File(fileName);
            debugInfo.append("File exists: ").append(xmlfile.exists()).append("\n");
            debugInfo.append("File can read: ").append(xmlfile.canRead()).append("\n");
            debugInfo.append("File length: ").append(xmlfile.length()).append(" bytes\n");
            debugInfo.append("File absolute path: ").append(xmlfile.getAbsolutePath()).append("\n");
            
            if (!xmlfile.exists()) {
                debugInfo.append("ERROR: File does not exist\n");
                writeDebugFile(debugInfo.toString());
                connectionSettings.setDatabaseName("FILE_NOT_FOUND");
                return connectionSettings;
            }
            
            if (!xmlfile.canRead()) {
                debugInfo.append("ERROR: Cannot read file (permission denied)\n");
                writeDebugFile(debugInfo.toString());
                connectionSettings.setDatabaseName("PERMISSION_DENIED");
                return connectionSettings;
            }
            
            // Try to read file content
            String fileContent = "";
            try {
                java.nio.file.Path path = java.nio.file.Paths.get(fileName);
                fileContent = new String(java.nio.file.Files.readAllBytes(path));
                debugInfo.append("File content length: ").append(fileContent.length()).append(" characters\n");
                debugInfo.append("First 200 chars of content:\n").append(
                    fileContent.length() > 200 ? fileContent.substring(0, 200) + "..." : fileContent
                ).append("\n");
            } catch (Exception readEx) {
                debugInfo.append("ERROR reading file content: ").append(readEx.getMessage()).append("\n");
                writeDebugFile(debugInfo.toString());
                connectionSettings.setDatabaseName("READ_ERROR");
                return connectionSettings;
            }
            
            // Parse XML
            debugInfo.append("Attempting to parse XML...\n");
            DocumentBuilderFactory dbFactory = DocumentBuilderFactory.newInstance();
            DocumentBuilder dBuilder = dbFactory.newDocumentBuilder();
            Document doc = dBuilder.parse(xmlfile);
            doc.getDocumentElement().normalize();
            debugInfo.append("XML parsed successfully\n");
            
            // Look for Resource elements
            NodeList nodeList = doc.getElementsByTagName("Resource");
            debugInfo.append("Found ").append(nodeList.getLength()).append(" Resource elements\n");
            
            for (int temp = 0; temp < nodeList.getLength(); temp++) {
                Node nNode = nodeList.item(temp);
                debugInfo.append("Processing Resource element ").append(temp).append("\n");
                
                if (nNode.getNodeType() == Node.ELEMENT_NODE) {
                    Element element = (Element) nNode;
                    String username = element.getAttribute("username");
                    String encryptedPassword = element.getAttribute("password");
                    String fullConnectionUrl = element.getAttribute("url");
                    String name = element.getAttribute("name");
                    String type = element.getAttribute("type");
                    
                    debugInfo.append("  name: ").append(name).append("\n");
                    debugInfo.append("  type: ").append(type).append("\n");
                    debugInfo.append("  username: ").append(username).append("\n");
                    debugInfo.append("  password: ").append(encryptedPassword != null && !encryptedPassword.isEmpty() ? "[ENCRYPTED]" : "EMPTY").append("\n");
                    debugInfo.append("  url: ").append(fullConnectionUrl).append("\n");
                    
                    if (fullConnectionUrl != null && !fullConnectionUrl.isEmpty()) {
                        // Try to decrypt password
                        String password = "";
                        try {
                            TipCryptoUtil cryptoUtil = new TipCryptoUtil();
                            password = cryptoUtil.decrypt(encryptedPassword);
                            debugInfo.append("  password decrypted: SUCCESS\n");
                        } catch (Exception decryptEx) {
                            debugInfo.append("  password decrypt ERROR: ").append(decryptEx.getMessage()).append("\n");
                        }
                        
                        // Extract database name using manual parsing to handle all scenarios
                        String databaseName = null;
                        debugInfo.append("  extracting databaseName from URL...\n");
                        
                        if (fullConnectionUrl.contains("databaseName=")) {
                            debugInfo.append("    found 'databaseName=' in URL\n");
                            
                            // Step 1: Find the start position after "databaseName="
                            int startIndex = fullConnectionUrl.indexOf("databaseName=") + "databaseName=".length();
                            debugInfo.append("    start index after 'databaseName=': ").append(startIndex).append("\n");
                            
                            // Step 2: Extract everything after "databaseName="
                            String afterDatabaseName = fullConnectionUrl.substring(startIndex);
                            debugInfo.append("    text after 'databaseName=': '").append(afterDatabaseName).append("'\n");
                            
                            // Step 3: Find the next semicolon (if any)
                            int semicolonIndex = afterDatabaseName.indexOf(";");
                            debugInfo.append("    semicolon index: ").append(semicolonIndex).append("\n");
                            
                            // Step 4: Extract the value
                            if (semicolonIndex != -1) {
                                // There's a semicolon, so take everything before it
                                databaseName = afterDatabaseName.substring(0, semicolonIndex);
                                debugInfo.append("    scenario: middle/first parameter (has semicolon after)\n");
                            } else {
                                // No semicolon found, so it's the last parameter - take everything
                                databaseName = afterDatabaseName;
                                debugInfo.append("    scenario: last/only parameter (no semicolon after)\n");
                            }
                            
                            // Step 5: Trim any whitespace (just in case)
                            databaseName = databaseName.trim();
                            debugInfo.append("    final databaseName after trim: '").append(databaseName).append("'\n");
                        } else {
                            debugInfo.append("    'databaseName=' not found in URL\n");
                        }
                        
                        debugInfo.append("  extracted databaseName: ").append(databaseName != null ? databaseName : "NULL").append("\n");
                        
                        // Determine database type
                        String databaseType = fullConnectionUrl.contains("jdbc:sqlserver://") ? "mssql" : "oracle";
                        debugInfo.append("  detected databaseType: ").append(databaseType).append("\n");
                        
                        // Get connection URL
                        String connectionUrl = databaseType.equals("oracle") ? fullConnectionUrl : getSanitizedConnectionUrl(fullConnectionUrl);
                        debugInfo.append("  processed connectionUrl: ").append(connectionUrl).append("\n");
                        
                        // Create connection settings
                        connectionSettings = new ConnectionSettings(connectionUrl, username, password, databaseName, databaseType);
                        debugInfo.append("ConnectionSettings created successfully\n");
                        
                        // Write debug info to file
                        writeDebugFile(debugInfo.toString());
                        return connectionSettings;
                    }
                }
            }
            
            debugInfo.append("No valid Resource element found with URL\n");
            writeDebugFile(debugInfo.toString());
            connectionSettings.setDatabaseName("NO_VALID_RESOURCE");
            
        } catch (Exception ex) {
            debugInfo.append("EXCEPTION: ").append(ex.getClass().getSimpleName()).append("\n");
            debugInfo.append("MESSAGE: ").append(ex.getMessage()).append("\n");
            debugInfo.append("STACK TRACE:\n");
            for (StackTraceElement element : ex.getStackTrace()) {
                debugInfo.append("  ").append(element.toString()).append("\n");
                if (debugInfo.length() > 2000) { // Limit size
                    debugInfo.append("  ... (truncated)\n");
                    break;
                }
            }
            
            writeDebugFile(debugInfo.toString());
            System.out.println(ex.getMessage());
        }
        
        return connectionSettings;
    }

    private static String getSanitizedConnectionUrl(String connectionUrl) {
        // Remove Instance Name, Port Number, Database Name and return only the Database Server name as connection url.
        if (connectionUrl.indexOf("//") != -1) {
            connectionUrl = connectionUrl.substring(connectionUrl.indexOf("//"));
            connectionUrl = connectionUrl.substring(2, connectionUrl.indexOf(":"));
        }
        return connectionUrl;
    }

    public static boolean isAttachmentExistsInSrCritBeforeMigration(ConnectionSettings connectionSettings, MigrateSrAttachmentUtil migrateSrAttachmentUtil) throws Exception {
        try {
            boolean isMigrated = migrateSrAttachmentUtil.isAttachmentExistsInSrCritBeforeMigration(connectionSettings);
            return isMigrated;
        } catch (Exception e) {
            throw e;
        }
    }

    public static void executeSRAttachmentMigration(ConnectionSettings connectionSettings, MigrateSrAttachmentUtil migrateSrAttachmentUtil) throws Exception {
        try {
            migrateSrAttachmentUtil.executeSRAttachmentMigration(connectionSettings);
        } catch (Exception e) {
            throw e;
        }
    }

    public static void transferAttachmentsAfterMigration(ConnectionSettings connectionSettings, MigrateSrAttachmentUtil migrateSrAttachmentUtil) throws Exception {
        try {
            migrateSrAttachmentUtil.transferAttachmentsAfterMigration(connectionSettings);
        } catch (Exception e) {
            throw e;
        }
    }

    public static void migrateMbuNcTypesToCbu(ConnectionSettings connectionSettings) throws Exception {
        try {
            new NcTypeUtil().migrateNcTypesFromMbuBu(connectionSettings);
        } catch (Exception e) {
            Log.appendLog("Error occurred while executing sql file: "+ e.getMessage(), e);
            e.printStackTrace();
            throw e;
        }
    }

    public static void syncGtMasterTooUsageFromRiToolUsage(ConnectionSettings connectionSettings, String fileName) throws Exception {
        if(!isFileAlreadyExecuted(fileName.substring(0, fileName.length() - 4), connectionSettings)) {
            new SyncRiToolUsage().syncOldData(connectionSettings);
        }
    }

    private static void writeDebugFile(String debugContent) {
        try {
            // Create debug file in the TipQA logs directory
            String installDir = System.getenv("TIPWEB_INSTALL_DIR");
            String debugFileName;
            
            if (Settings.os.contains("linux")) {
                debugFileName = installDir + "/apache-tomcat/TipQA/logs/dbupdater_debug.log";
            } else {
                debugFileName = installDir + "\\apache-tomcat\\TipQA\\logs\\dbupdater_debug.log";
            }
            
            // Ensure the logs directory exists
            File logDir = new File(debugFileName).getParentFile();
            if (!logDir.exists()) {
                logDir.mkdirs();
            }
            
            // Check file size and rotate if necessary (limit: 5MB)
            File debugFile = new File(debugFileName);
            final long MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
            
            if (debugFile.exists() && debugFile.length() > MAX_FILE_SIZE) {
                rotateDebugFile(debugFile);
            }
            
            // Write debug content to file (append mode to keep history)
            try (java.io.FileWriter fw = new java.io.FileWriter(debugFileName, true);
                 java.io.BufferedWriter bw = new java.io.BufferedWriter(fw)) {
                bw.write(debugContent);
                bw.write("\n" + "=".repeat(50) + "\n\n");
                bw.flush();
            }
            
            // Print the file location to console (in case it's visible)
            System.out.println("Debug info written to: " + debugFileName);
            
        } catch (Exception e) {
            // Fallback: if file writing fails, print to console
            System.err.println("Failed to write debug file: " + e.getMessage());
            System.err.println("Debug content:");
            System.err.println(debugContent);
        }
    }
    
    private static void rotateDebugFile(File currentFile) {
        try {
            String currentPath = currentFile.getAbsolutePath();
            String baseName = currentPath.substring(0, currentPath.lastIndexOf('.'));
            String extension = currentPath.substring(currentPath.lastIndexOf('.'));
            
            // Keep maximum of 3 backup files (dbupdater_debug.log.1, .2, .3)
            final int MAX_BACKUP_FILES = 3;
            
            // Shift existing backup files
            for (int i = MAX_BACKUP_FILES; i > 1; i--) {
                File oldBackup = new File(baseName + extension + "." + (i - 1));
                File newBackup = new File(baseName + extension + "." + i);
                
                if (oldBackup.exists()) {
                    if (newBackup.exists()) {
                        newBackup.delete(); // Delete oldest backup
                    }
                    oldBackup.renameTo(newBackup);
                }
            }
            
            // Move current file to .1
            File firstBackup = new File(baseName + extension + ".1");
            if (firstBackup.exists()) {
                firstBackup.delete();
            }
            currentFile.renameTo(firstBackup);
            
            System.out.println("Debug log rotated. Backup created: " + firstBackup.getName());
            
        } catch (Exception e) {
            System.err.println("Failed to rotate debug log: " + e.getMessage());
            // If rotation fails, just truncate the current file to prevent it from growing indefinitely
            try {
                new java.io.FileWriter(currentFile.getAbsolutePath(), false).close();
                System.out.println("Debug log truncated due to rotation failure.");
            } catch (Exception truncateEx) {
                System.err.println("Failed to truncate debug log: " + truncateEx.getMessage());
            }
        }
    }

}
