package com.tiptech.cleandbtool.repositories;

import com.tiptech.cleandbtool.controllers.LogDetailForPartNumberCleanup;
import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.dto.SqlValidationResult;
import com.tiptech.cleandbtool.dto.ValidationResult;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.utils.SwingWorker;
import com.tiptech.cleandbtool.utils.Utils;
import com.tiptech.cleandbtool.utils.SqlSecurityUtil;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStreamReader;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Arrays;
import java.util.Objects;

public class DatabaseConnectionRepository {

    public static final String TYPE_ORACLE = "oracle";
    public static final String TYPE_MSSQL = "mssql";

    public static void runSql(Connection connection, String sql) throws SQLException {
        Statement stmt = connection.createStatement();
        stmt.execute(sql);
    }

    public static void saveConnection(ConnectionSettings connectionSettings) throws Exception {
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
        } catch (Exception e) {
            System.out.println(e.getMessage());
            return  null;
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
        
        // Validate connection URL for security
        ValidationResult urlValidation = SqlSecurityUtil.validateConnectionUrl(connectionUrl, dataBaseType);
        if (!urlValidation.isValid()) {
            throw new Exception("Invalid connection URL: " + urlValidation.getErrorMessage());
        }
        // Use the sanitized URL from validation
        connectionUrl = urlValidation.getSanitizedUrl();

        if(!Objects.isNull(connectionSettings.getDatabaseName()) && !connectionSettings.getDatabaseName().isEmpty() && "mssql".equalsIgnoreCase(dataBaseType)) {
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

    public static void runSQLScripts(ConnectionSettings connectionSettings,String databaseType, String directoryName, SwingWorker swingWorker) throws  Exception {
        if(connectionSettings == null) {
			return;
		}

        String serverName = getServerNameFromConnectionSettings(databaseType, connectionSettings);
        String currentDirectory = Settings.directory;
        String folderPath = currentDirectory+"\\WEB-INF\\database_scripts\\" + directoryName;

        if("oracle".equalsIgnoreCase(databaseType)) {
            folderPath+="\\oracle";
        } else {
            folderPath+= "\\sqlserver";
        }

        if(Settings.os.contains("linux")) {
            folderPath = folderPath.replaceAll("\\\\","/");
        }

        File folder = new File(folderPath);
        File[] listOfFiles = folder.listFiles();
        Arrays.sort(listOfFiles);

        if(!folder.exists()) {
            throw new Exception("Directory Not Found");
        }
        if(listOfFiles == null) {
            return;
        }
        
        int counter = 0;

        LogDetailForPartNumberCleanup.appendLog("Running SQL  Scripts from "+ folderPath+" \n");

        String updateSqlPrepFilePath  = folderPath + "\\update_prep.sql";
        if(Settings.os.contains("linux")) {
            updateSqlPrepFilePath = updateSqlPrepFilePath.replaceAll("\\\\","/");
        }

        File updatePrepSqlFile = new File(updateSqlPrepFilePath);
        if(updatePrepSqlFile.exists()) {
            runSQLFile(connectionSettings, serverName, updatePrepSqlFile);
        }

        long startTime = System.nanoTime();

        for(File file : listOfFiles) {
            if (file.isFile()) {
                runSQLFile(connectionSettings, serverName, file);
                counter ++;
                swingWorker.publish(counter);
            }
        }

        long endTime = System.nanoTime();
        calculateTotalTimeConsumption(startTime, endTime);
        LogDetailForPartNumberCleanup.appendLog("Done");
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
        } else {
            String connectionUrl = connectionSettings.getConnectionUrl();
            if(!connectionUrl.contains("jdbc:oracle:thin:@")) {
                connectionUrl = "jdbc:oracle:thin:@" + connectionUrl;
            }
            String[] splittedConnectionUrl = connectionUrl.split(":");
            serverName = "//" + splittedConnectionUrl[3].substring(1)+":" + splittedConnectionUrl[4];
            if(splittedConnectionUrl.length == 6) {
                serverName+= "/" + splittedConnectionUrl[5];
            }
        }

        return serverName;
    }

    public static void runSQLFile(ConnectionSettings connectionSettings, 
            String serverName, File file) throws Exception {
        ProcessBuilder processBuilder = new ProcessBuilder();
        String sqlCommand;
        Process proc;
        try {
            if(connectionSettings.getDatabaseType().equalsIgnoreCase("mssql")) {
                sqlCommand = "sqlcmd -S " + serverName + "  -U  " + connectionSettings.getUserName() + "  -P " + connectionSettings.getPassword() + " -d " + connectionSettings.getDatabaseName() + " -i \"" + file.getAbsolutePath() + "\"  -b -r ";
            } else {
                sqlCommand = "sqlplus -S "+ connectionSettings.getUserName() +"/"+connectionSettings.getPassword()+"@"+ serverName + " @\"" + file.getAbsolutePath()+"\"";
            }

            if(Settings.os.contains("win")) {
                processBuilder.command("cmd.exe", "/c", sqlCommand);
            }else{
                processBuilder.command("bash", "-c", sqlCommand);
            }

            proc = processBuilder.start();
            BufferedReader stdInput = new BufferedReader(new InputStreamReader(proc.getInputStream()));
            BufferedReader stdError = new BufferedReader(new InputStreamReader(proc.getErrorStream()));
            String line = null;
            
            while ((line = stdInput.readLine()) != null) {
                if (line.toLowerCase().contains("skipped")) {
                    LogDetailForPartNumberCleanup.appendLog(file.getName() + " : Skipped");
                    break;
                } else if(line.toLowerCase().contains("error")) {
                    LogDetailForPartNumberCleanup.appendLog(file.getName() + " : Error");
                    throw new Exception("SQL error");
                } else if(line.toLowerCase().contains("execute")) {
                    LogDetailForPartNumberCleanup.appendLog(file.getName() + ": Executing");
                }
            }
            
            while ((line = stdError.readLine()) != null) {
                if(!line.isEmpty()) {
                    LogDetailForPartNumberCleanup.appendLog(file.getName() + " : Error");
                    throw new Exception("SQL error");
                }
            }
            
        } catch (Exception e) {
            LogDetailForPartNumberCleanup.appendLog("Error occurred while executing sql file: "+ e.getMessage(), e);
            e.printStackTrace();
            throw e;
        }
    }

    public static ResultSet runSqlQuery(Connection connection, String sql) throws SQLException {
        Statement stmt = connection.createStatement();
        return  stmt.executeQuery(sql);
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

        LogDetailForPartNumberCleanup.appendLog(logMsg);
    }
}
