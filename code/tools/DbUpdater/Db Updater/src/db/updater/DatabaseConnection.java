package db.updater;



import java.awt.TextArea;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Objects;

public class DatabaseConnection {
   // private static Connection connection;

//    public static Connection getConnection() {
//        return connection;
//    }

    public static Boolean testConnection(ConnectionSettings connectionSettings){
        try {
            Connection connection = DatabaseConnection.makeConnection(connectionSettings);
            connection.close();
            return  true;
        } catch(Exception ex) {
            return  false;
        }
    }

    /*

     */
    public static void runSql(Connection connection, String sql, TextArea log) throws SQLException {
        try {
            Statement stmt = connection.createStatement();
            stmt.execute(sql);
        }catch (SQLException e) {
            throw e;
        } catch (Exception e) {
            log.append("\nConnection Rejected");
        }
    }

    public static void saveConnection(ConnectionSettings connectionSettings) {
        try {
            String currentDirectory = System.getProperty("user.dir");
            ObjectOutputStream outputStream = new ObjectOutputStream(new FileOutputStream(currentDirectory+"\\resources\\connection.txt"));
            outputStream.writeObject(connectionSettings);
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }

    public static ConnectionSettings generateConnection() {
        try {
            String currentDirectory = System.getProperty("user.dir");
            ObjectInputStream objectInputStream = new ObjectInputStream(new FileInputStream(currentDirectory+"\\resources\\connection.txt"));
            return (ConnectionSettings) objectInputStream.readObject();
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
            connectionUrl+=";databaseName="+connectionSettings.getDatabaseName();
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

    public static void runSQLScrips(String directoryName, TextArea logs) {
        String currentDirectory = System.getProperty("user.dir");
        File folder = new File(currentDirectory+"\\resources\\" + directoryName);
        System.out.println(folder.getAbsolutePath());
        File[] listOfFiles = folder.listFiles();
        for(File file : listOfFiles) {
            logs.append("\nRunning Script :" + file);
        }
    }
}
