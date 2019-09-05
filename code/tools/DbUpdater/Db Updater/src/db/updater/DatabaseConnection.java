package db.updater;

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
import java.util.Objects;

public class DatabaseConnection {
   // private static Connection connection;

//    public static Connection getConnection() {
//        return connection;
//    }

//    public static Boolean testConnection(ConnectionSettings connectionSettings){
//        try {
//            Connection connection = DatabaseConnection.makeConnection(connectionSettings);
//            connection.close();
//            return  true;
//        } catch(Exception ex) {
//            return  false;
//        }
//    }

    public static void runSql(Connection connection, String sql) throws SQLException {
        try {
            Statement stmt = connection.createStatement();
            stmt.execute(sql);
        }catch (SQLException e) {
            throw e;
        } catch (Exception e) {
            Log.appendLog("\nConnection Rejected");
        }
    }

    public static void saveConnection(ConnectionSettings connectionSettings) throws Exception {
            ObjectOutputStream outputStream = new ObjectOutputStream(new FileOutputStream("connection.txt"));
            outputStream.writeObject(connectionSettings);
            outputStream.close();
    }

    public static ConnectionSettings generateConnection() {
        try {
            ObjectInputStream objectInputStream = new ObjectInputStream(new FileInputStream("connection.txt"));
            ConnectionSettings connectionSettings = (ConnectionSettings) objectInputStream.readObject();
            objectInputStream.close();
            return connectionSettings;
        } catch (Exception e) {
            System.out.println(e.getMessage());
            return  null;
        }
    }

    public static Connection makeConnection (ConnectionSettings connectionSettings) throws Exception {
        if(connectionSettings == null) throw new Exception("no connection");
        String dataBaseType = connectionSettings.getDatabaseType();
        String connectionUrl = connectionSettings.getConnectionUrl();
        String userName = connectionSettings.getUserName();
        String password = connectionSettings.getPassword();
        if(!Objects.isNull(connectionSettings.getDatabaseName()) && !connectionSettings.getDatabaseName().isEmpty() ) {
            if("mssql".equalsIgnoreCase(dataBaseType)) {
                connectionUrl += ";databaseName=" + connectionSettings.getDatabaseName();
            }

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
        }
        Connection connection = DriverManager.getConnection(connectionUrl,userName,password);
        return  connection;
    }

    public static void runSQLScripts(ConnectionSettings connectionSettings,String databaseType, String directoryName) throws  Exception {
        if(connectionSettings == null) return;
        String serverName = null;
        if("mssql".equalsIgnoreCase(databaseType)) {
            String[] connectionUrl = connectionSettings.getConnectionUrl().split(";instanceName=");
            serverName = connectionSettings.getConnectionUrl();
            if (connectionUrl.length == 2) {
                serverName = connectionUrl[0] + "\\" + connectionUrl[1];
            }
        } else {
            String[] connectionUrl = connectionSettings.getConnectionUrl().split(":");
            // serverName = connectionSettings.getConnectionUrl();
            serverName = connectionUrl[0]+":"+connectionUrl[1];
        }

        String currentDirectory = Settings.directory;
        String folderPath = currentDirectory+"\\database_scripts\\" + directoryName;
        if("oracle".equalsIgnoreCase(databaseType)) {
            folderPath+="\\oracle";
        } else {
            folderPath+= "\\sqlserver";
        }
        File folder = new File(folderPath);
        File[] listOfFiles = folder.listFiles();
        if(!folder.exists()) {
            throw new Exception("Directory Not Found");
        }
        if(listOfFiles == null) {
            return;
        }

        Log.appendLog("Running SQL  Scripts from "+ folderPath);

        String sqlCommand = null;
        Runtime rt;
        Process proc;
        if("mssql".equalsIgnoreCase(databaseType)) {
             sqlCommand = "sqlcmd -S " + serverName + "  -U  " + connectionSettings.getUserName() + "  -P " + connectionSettings.getPassword() + " -d " + connectionSettings.getDatabaseName() + " -i \"" + folderPath + "\\update_prep.sql" + "\"  -b -r ";
             rt = Runtime.getRuntime();
             rt.exec(sqlCommand);
        } else {
           // ProcessBuilder processBuilder = new ProcessBuilder("sqlplus", "SYSTEM/Enosis123@localhost", f);
            rt = Runtime.getRuntime();
            rt.exec(sqlCommand);
        }

        for(File file : listOfFiles) {
            if (file.isFile()) {
                try {
                    if(connectionSettings.getDatabaseType().equalsIgnoreCase("mssql")) {
                        sqlCommand = "sqlcmd -S " + serverName + "  -U  " + connectionSettings.getUserName() + "  -P " + connectionSettings.getPassword() + " -d " + connectionSettings.getDatabaseName() + " -i \"" + file.getAbsolutePath() + "\"  -b -r ";
                        proc = rt.exec(sqlCommand);
                    } else {
                        sqlCommand ="@'" + file.getAbsolutePath()+"'";
                       // sqlCommand = sqlCommand.replaceAll("\\s+","\\");

                        proc = rt.exec(sqlCommand);
                    }

                    BufferedReader stdInput = new BufferedReader(new InputStreamReader(proc.getInputStream()));
                    BufferedReader stdError = new BufferedReader(new InputStreamReader(proc.getErrorStream()));
                    //System.out.println("Here is the standard error of the sqlCommand (if any):\n");
                    String s = null;
                    while ((s = stdError.readLine()) != null) {
                        Log.appendLog("Error in " + file.getName() + "  : " + s);
                        return;
                    }

                    while ((s = stdInput.readLine()) != null) {
                        System.out.println(s);
                        if (s.toLowerCase().contains("skipped")) {
                            Log.appendLog(file.getName() + " : Skipped");
                            break;
                        } else if(s.toLowerCase().contains("error")) {
                            Log.appendLog(file.getName() + " : Error");
                            break;
                        } else {

                        }
                    }

                } catch (Exception e) {
                    Log.appendLog("Error : "+ e.getMessage());
                    return;
                }
            }
        }
    }

    public static ResultSet runSqlQuery(Connection connection, String sql) throws SQLException {
        Statement stmt = connection.createStatement();
        return  stmt.executeQuery(sql);
    }

}
