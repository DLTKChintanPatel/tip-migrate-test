// LINT_TAG E2755E495ACB0809ED9B88723246C095862219CE792F035D5B04CD0483AC9469
package com.tiptech.dbupdaterapplication;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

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
import java.util.List;
import java.util.Objects;
import java.util.Properties;
import javax.swing.JOptionPane;
import javax.swing.SwingWorker;

public class DatabaseConnection {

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
        }
        Connection connection = DriverManager.getConnection(connectionUrl,userName,password);
        return  connection;
    }
    
    public static void runSQLScripts(ConnectionSettings connectionSettings,String databaseType, String directoryName) throws  Exception {
       (new MySwingWorker()  
        { 
            @Override
            protected String doInBackground() throws Exception  
            { 
                runSQLScripts(connectionSettings,databaseType, directoryName, this);
                String res = "Finished Execution"; 
                return res; 
            } 
  
            @Override
            protected void process(List chunks) 
            { 
                int i = (int)chunks.get(chunks.size()-1);
                MainMenu.progressBar.setValue(i);
            } 
  
            @Override
            protected void done()  
            { 
                // this method is called when the background  
                // thread finishes execution 
                try 
                { 
                      MainMenu.comPlete();
                      Log.appendLog("Done of Swing");
                }  
 
                catch (Exception e)  
                { 
                    e.printStackTrace(); 
                    Log.appendLog("Exeption Done of Swing");
                } 
            } 
        }).execute();
    }

    public static void runSQLScripts(ConnectionSettings connectionSettings,String databaseType, String directoryName, MySwingWorker have) throws  Exception {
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
        if(!folder.exists()) {
            throw new Exception("Directory Not Found");
        }
        if(listOfFiles == null) {
            return;
        }
        
        int counter = 0;
        MainMenu.initiatePbar(listOfFiles.length);

        Log.appendLog("Running SQL  Scripts from "+ folderPath+" \n");
        
        
        

        String sqlCommand = null;
        Runtime rt = Runtime.getRuntime();
        Process proc;
        String updateSqlPrepFilePath  = folderPath + "\\update_prep.sql";
        if(Settings.os.contains("linux")) {
            updateSqlPrepFilePath = updateSqlPrepFilePath.replaceAll("\\\\","/");
        }

        File updatePrepSqlFile = new File(updateSqlPrepFilePath);
        if(updatePrepSqlFile.exists()) {
            if ("mssql".equalsIgnoreCase(databaseType)) {
                sqlCommand = "sqlcmd -S " + serverName + "  -U  " + connectionSettings.getUserName() + "  -P " + connectionSettings.getPassword() + " -d " + connectionSettings.getDatabaseName() + " -i \"" + folderPath + "\\update_prep.sql" + "\"  -b -r ";
                proc = rt.exec(sqlCommand);
                proc.waitFor();
            } else {
                sqlCommand = "sqlplus -S "+ connectionSettings.getUserName() +"/"+connectionSettings.getPassword()+"@"+ serverName + " @\"" + updateSqlPrepFilePath+"\"";
                proc = rt.exec(sqlCommand);
                proc.waitFor();
            }
        }

        
        for(File file : listOfFiles) {
            if (file.isFile()) {
                runSQLFile(connectionSettings, serverName, file, rt);
                counter ++;
                have.myPublish(counter);
            }
        }
        Log.appendLog("Done");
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
            String serverName, File file, Runtime rt) throws Exception {
        String sqlCommand;
        Process proc;
        try {
            if(connectionSettings.getDatabaseType().equalsIgnoreCase("mssql")) {
                sqlCommand = "sqlcmd -S " + serverName + "  -U  " + connectionSettings.getUserName() + "  -P " + connectionSettings.getPassword() + " -d " + connectionSettings.getDatabaseName() + " -i \"" + file.getAbsolutePath() + "\"  -b -r ";
                rt = Runtime.getRuntime();
            } else {
                sqlCommand = "sqlplus -S "+ connectionSettings.getUserName() +"/"+connectionSettings.getPassword()+"@"+ serverName + " @\"" + file.getAbsolutePath()+"\"";
                
            }
            proc = rt.exec(sqlCommand);
            BufferedReader stdInput = new BufferedReader(new InputStreamReader(proc.getInputStream()));
            BufferedReader stdError = new BufferedReader(new InputStreamReader(proc.getErrorStream()));
            String s = null;
            
            while ((s = stdInput.readLine()) != null) {
                if (s.toLowerCase().contains("skipped")) {
                    Log.appendLog(file.getName() + " : Skipped");
                    break;
                } else if(s.toLowerCase().contains("error")) {
                    Log.appendLog(file.getName() + " : Error");
                    throw new Exception("SQL error");
                } else if(s.toLowerCase().contains("execute")) {
                    Log.appendLog(file.getName() + ": Executing");
                }
            }
            
            while ((s = stdError.readLine()) != null) {
                if(!s.isEmpty()) {
                    Log.appendLog(file.getName() + " : Error");
                    throw new Exception("SQL error");
                }
            }
            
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

    public static SessionFactory getSessionFactoryForConfiguration(ConnectionSettings connectionSettings) throws Exception {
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
                connectionUrl = "jdbc:sqlserver://" + connectionUrl + ";databaseName=" + databaseName + ";";
            }
        }

        prop.setProperty("hibernate.hbm2ddl.auto", "create");
        prop.setProperty("hibernate.show_sql", "true");
        prop.setProperty("dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.username", userName);
        prop.setProperty("hibernate.connection.password", password);

        SessionFactory sessionFactoryHost = new Configuration().configure("hibernate.cfg.xml")
                .addPackage("com.tiptech.dbupdaterapplication")
                .addProperties(prop)
                .buildSessionFactory();

        return sessionFactoryHost;
    }

    public static SessionFactory getSessionFactory()throws Exception {
        ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
        return DatabaseConnection.getSessionFactoryForConfiguration(connectionSettings);
    }
}
