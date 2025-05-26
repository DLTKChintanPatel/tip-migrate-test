// LINT_TAG 188183CF7F25487BEAA55C645C4E33FDDA006DFF83ACB8D897FD3EE6F8940167
package com.tiptech.dbupdaterapplication;

import com.tiptech.dbupdaterapplication.entities.TimeZoneSelectModal;
import com.tiptech.tipqadatamodel.domain.DomainBase;
import org.hibernate.SessionFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;

import javax.swing.JButton;
import javax.swing.JOptionPane;
import javax.swing.JTabbedPane;
import javax.swing.JTextArea;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.net.URL;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Enumeration;
import java.util.List;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;

import static com.tiptech.dbupdaterapplication.DatabaseConnection.getServerNameFromConnectionSettings;

public class CreateDatabaseActionListeners implements ActionListener {
    private CreateNewDatabase createNewDatabaseGUI;
    private MainMenu mainMenu;

    public CreateDatabaseActionListeners(CreateNewDatabase createNewDatabase, MainMenu mainMenu) {
        this.createNewDatabaseGUI = createNewDatabase;
        this.mainMenu = mainMenu;
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        switch (e.getActionCommand().toLowerCase()) {
            case "next":
                performNextButtonClick(e);
                break;
            case "back":
                performPreviousButtonClick(e);
                break;
            case "cancel":
                createNewDatabaseGUI.dispose();
                break;
            case "finish":
                createNewDatabaseGUI.dispose();
                performFinishButtonClick();
                break;
            case "newuser":
                perFormNewUserCheckboxClick();
                break;
            default:
                break;
        }
    }

    private void perFormNewUserCheckboxClick() {
        boolean isNewUser = createNewDatabaseGUI.getNewUserCheckBox().isSelected();
        createNewDatabaseGUI.getUsernameTextField().setVisible(isNewUser);
        createNewDatabaseGUI.getPasswordField().setVisible(isNewUser);
        createNewDatabaseGUI.getDbaPassWordLable().setVisible(isNewUser);
        createNewDatabaseGUI.getDbaUsernameLabel().setVisible(isNewUser);
    }

    private void performNextButtonClick (ActionEvent e) {
        int selectedTab = createNewDatabaseGUI.getTabs().getSelectedIndex();
        String databaseType = String.valueOf(createNewDatabaseGUI.getDatabaseType().getSelectedItem());
        String databaseName = createNewDatabaseGUI.getDatabaseName().getText();
        /*if (createNewDatabaseGUI.getDatabaseName().getForeground().equals(Color.LIGHT_GRAY)) {
            databaseName = "";
        }*/
        if(selectedTab == 0) {
            if(databaseName.isEmpty()) {
                showError("Enter " +  (databaseType.equalsIgnoreCase("oracle") ?  " Schema Name"  : " Database Name"));
                return;
            }
            if("oracle".equalsIgnoreCase(databaseType)) {
                createNewDatabaseGUI.getUsernameTextField().setText(databaseName);
                createNewDatabaseGUI.getUsernameTextField().setEditable(false);
                createNewDatabaseGUI.getNewUserCheckBox().setSelected(true);
                createNewDatabaseGUI.getNewUserCheckBox().setEnabled(false);
            } else {
                createNewDatabaseGUI.getUsernameTextField().setText("");
                createNewDatabaseGUI.getUsernameTextField().setEditable(true);
                createNewDatabaseGUI.getNewUserCheckBox().setSelected(false);
                createNewDatabaseGUI.getNewUserCheckBox().setEnabled(true);
            }
            perFormNewUserCheckboxClick();
        }

        if(selectedTab ==  1) {
            boolean isNewUser = createNewDatabaseGUI.getNewUserCheckBox().isSelected();
            String username = createNewDatabaseGUI.getUsernameTextField().getText();
            String password = String.valueOf(createNewDatabaseGUI.getPasswordField().getPassword());
            /*if (createNewDatabaseGUI.getUsernameTextField().getForeground().equals(Color.LIGHT_GRAY)) {
                username = "";
            }
            if (createNewDatabaseGUI.getPasswordField().getForeground().equals(Color.LIGHT_GRAY)) {
                password = "";
            }*/
            if(isNewUser && (username.isEmpty() || password.isEmpty())) {
                showError("Enter Username and Password");
                return;
            }

        }

        if(selectedTab >= 2) {
            return;
        }
        JTabbedPane tab = createNewDatabaseGUI.getTabs();
        tab.setEnabledAt(selectedTab,false);
        tab.setEnabledAt(++selectedTab,true);
        tab.setSelectedIndex(selectedTab);
        JButton  button = (JButton) e.getSource();

        if(selectedTab > 0) {
            createNewDatabaseGUI.getBackButton().setEnabled(true);
        }
        if(selectedTab ==  2) {
            button.setEnabled(false);
            createNewDatabaseGUI.getFinishButton().setEnabled(true);
            JTextArea summary = createNewDatabaseGUI.getSummaryTextArea();
            summary.setText("A new TIPQA " + createNewDatabaseGUI.getDatabaseName().getText()  );
            String user = createNewDatabaseGUI.getDbaUsername().getText();
            if(createNewDatabaseGUI.getNewUserCheckBox().isSelected()) {
                user = createNewDatabaseGUI.getUsernameTextField().getText();
            }
            summary.append("  owned by the user " + user+"  will be created. ");
        }
    }

    private void performPreviousButtonClick(ActionEvent e) {
        int selectedTab = createNewDatabaseGUI.getTabs().getSelectedIndex();
        if(selectedTab == 0 ) {
            return;
        }
        JTabbedPane tab = createNewDatabaseGUI.getTabs();
        tab.setEnabledAt(selectedTab,false);
        tab.setEnabledAt(--selectedTab,true);
        tab.setSelectedIndex(selectedTab);

        JButton  button = (JButton) e.getSource();
        if(selectedTab == 0) {
            button.setEnabled(false);
        }
        if(selectedTab < 2) {
            createNewDatabaseGUI.getNextButton().setEnabled(true);
            createNewDatabaseGUI.getFinishButton().setEnabled(false);
        }
    }

    private void performFinishButtonClick() {
        (new DbUpdaterSwingWorker() {

            @Override
            protected Object doInBackground() throws Exception {
                mainMenu.enableDisableCreateDatabaseButton(false);
                createDatabase(this);
                String res = "Finished Execution";
                return res;
            }

            @Override
            protected void process(List chunks) {
                int i = (int) chunks.get(chunks.size()-1);
                MainMenu.progressBar.setValue(i);
            }

            @Override
            protected void done() {
                try {
                    MainMenu.completeProgressBar();
                    mainMenu.enableDisableCreateDatabaseButton(true);
                }
                catch (Exception e) {
                    e.printStackTrace();
                }
            }
        }).execute();
    }

    private void createDatabase(DbUpdaterSwingWorker swingWorker) throws InterruptedException {

        MainMenu.progressBar.setIndeterminate(true);
        MainMenu.progressBar.setVisible(true);
        MainMenu.progressBar.setString("Creating Database");

        String databaseType = String.valueOf(createNewDatabaseGUI.getDatabaseType().getSelectedItem());
        String hostName = createNewDatabaseGUI.getHostName().getText();
        String databaseName = createNewDatabaseGUI.getDatabaseName().getText();
        String dbaUsername = createNewDatabaseGUI.getDbaUsername().getText();
        String dbaPassword = String.valueOf(createNewDatabaseGUI.getDbaPasswordField().getPassword());
        String schemaType = String.valueOf(createNewDatabaseGUI.getSchemaType().getSelectedItem());
        boolean isNewUser = createNewDatabaseGUI.getNewUserCheckBox().isSelected();
        String username = createNewDatabaseGUI.getUsernameTextField().getText();
        String password = String.valueOf(createNewDatabaseGUI.getPasswordField().getPassword());
        boolean saveConnection = createNewDatabaseGUI.getSaveConnectionCheckBox().isSelected();
        ConnectionSettings connectionSettings = new ConnectionSettings(hostName, dbaUsername, dbaPassword, null, databaseType);
        DatabaseConnection.isProcessCompletedWithError = false;

        Log.appendLog("\n");
        Log.appendLog("Creating new Database "+ databaseName+".\n");
        String currentStep = "creating database";

        String userSql = null;
        if(isNewUser) {
            if(username.isEmpty() || password.isEmpty()) {
                JOptionPane.showMessageDialog(createNewDatabaseGUI,
                        "Please Enter Username and Password.",
                        "Warning",
                        JOptionPane.WARNING_MESSAGE);
                return;
            }

            if("mssql".equalsIgnoreCase(databaseType)) {
                userSql = userSqlForMsSql(username, password);
            } else if("oracle".equalsIgnoreCase(databaseType)) {
                userSql = userSqlForOracle(username, password);
            }
        }

        String errorMsg = null;
        Connection connection = null;
        boolean isDatabaseAlreadyExist = false;
        try {
            connection = DatabaseConnection.makeConnection(connectionSettings);

            isDatabaseAlreadyExist = isExistingDatabase(connection, databaseType, databaseName);
            if (isDatabaseAlreadyExist) {
                return;
            }

            if("mssql".equalsIgnoreCase(databaseType)){
                String sql = "CREATE DATABASE " + databaseName;
                DatabaseConnection.runSql(connection,sql);
                connectionSettings.setDatabaseName(databaseName);
                connection = DatabaseConnection.makeConnection(connectionSettings);
                if(isNewUser) {
                    currentStep = "creating user";
                    DatabaseConnection.runSql(connection,userSql);
                    connectionSettings.setUserName(username);
                    connectionSettings.setPassword(password);
                    connection = DatabaseConnection.makeConnection(connectionSettings);
                }
            }
            else {
                DatabaseConnection.runSql(connection,"alter session set \"_ORACLE_SCRIPT\"=true");
                DatabaseConnection.runSql(connection,userSql);
                DatabaseConnection.runSql(connection,"grant create session, create table, create view, CONNECT, RESOURCE, alter session TO  " + username);
                DatabaseConnection.runSql(connection,"alter user " + username + " default role ALL");
                DatabaseConnection.runSql(connection,"alter user "+ username+ " default tablespace users\n" +
                        "quota unlimited on users");
                DatabaseConnection.runSql(connection,"grant DBA to " + username);
                connectionSettings.setUserName(username);
                connectionSettings.setPassword(password);
                connection = DatabaseConnection.makeConnection(connectionSettings);
            }

            Log.appendLog("The database " + databaseName + " has been created successfully.\n");

            String severTimeZoneOffset = SQLQueryHelper.getDBTimeZoneOffset(connectionSettings);
            DatabaseConnection.severTimeZoneId = TimeZoneSelectModal.showModal(severTimeZoneOffset);

            MainMenu.progressBar.setString("Creating tables from hibernate file");
            
            currentStep = "creating database table from hibernate";
            createDatabaseTablesFromHibernateFiles(connectionSettings);

            MainMenu.progressBar.setString(null);
            MainMenu.progressBar.setIndeterminate(false);

            currentStep = "executing scripts";
            if("default".equalsIgnoreCase(schemaType)) {
                Log.appendLog("Executing scripts from default schema type.\n");
                DatabaseConnection.runSQLScripts(connectionSettings,databaseType,"Default", swingWorker);
            }
            else if("demo".equalsIgnoreCase(schemaType)) {
                Log.appendLog("Executing scripts from default and demo schema type.\n");
                DatabaseConnection.runSQLScripts(connectionSettings,databaseType,"Default", swingWorker);
                DatabaseConnection.runSQLScripts(connectionSettings,databaseType,"Demo", swingWorker);
            } else {
                showError("Schema Type "+ schemaType + " Not Implemented");
                return;
            }

            Log.appendLog("\n Updating database to the latest version.\n");
            DatabaseConnection.runSQLScripts(connectionSettings, databaseType,"Update", swingWorker);

            Log.appendLog("\n Script executing has been completed successfully.\n");

            //TODO: will be added database comparison related log later.
            //getDatabaseCreateSummary(connectionSettings);
            

            if(saveConnection) {
                try {
                    DatabaseConnection.saveConnection(connectionSettings);
                    mainMenu.checkConnection();
                    mainMenu.checkVersion(false, false);
                } catch (Exception e) {
                    Log.appendLog("Error Saving Connection : "+ e.getMessage(), e);
                }
            }
            if (DatabaseConnection.isProcessCompletedWithError) {
                Log.appendLog("Database creation process has been completed with error. Please review the log file for more details.");
            } else {
                Log.appendLog("Database creation process has been completed.");
            }
            connection.close();
        } catch (SQLException e) {
            errorMsg = e.getMessage();
        } catch (Exception e) {
            errorMsg = e.getMessage();
        } finally {
            DatabaseConnection.isProcessCompletedWithError = false;
            if (!isDatabaseAlreadyExist) {
                boolean isDatabaseDropConfirmed = takeConfirmationBeforeDroppingDatabase(errorMsg, databaseName, username);
                if (isDatabaseDropConfirmed) {
                    Log.appendLog("\n  The database creation has failed. Dropping the schema...");
                    boolean isSuccess = false;
                    if (connection != null || !"mssql".equalsIgnoreCase(databaseType)) {
                        int threshold = 10;
                        for (int i = 1; !isSuccess && i <= threshold; ++i) {
                            isSuccess = dropDatabaseOnUnsuccessfulDatabaseCreation(connection, connectionSettings, dbaUsername, dbaPassword, databaseName);
                            Thread.sleep(2000);
                        }
                    } else {
                        Log.appendLog("Connection error while dropping database");
                    }

                    if (isSuccess) {
                        Notifications.clearNotifications();
                        errorMsg = "The database creation has failed and the schema was dropped for the following reason:\n" + errorMsg;
                        showError(errorMsg);
                    }
                }
            }
            Notifications.showNotification();
            Log.appendLineBreak();
        }
    }

    private String userSqlForMsSql(String username, String password) {
        validateUsername(username);
        validatePassword(password);
        
        StringBuilder userSQL = new StringBuilder(1024);
        userSQL.append("CREATE LOGIN ");
        userSQL.append(escapeSqlIdentifier(username));
        userSQL.append(" WITH PASSWORD = '");
        userSQL.append(escapeSqlString(password));
        userSQL.append("'");
        userSQL.append(", CHECK_EXPIRATION=OFF, CHECK_POLICY=OFF");
        userSQL.append("\n\n");
        userSQL.append("CREATE USER ");
        userSQL.append(escapeSqlIdentifier(username));
        userSQL.append(" FOR LOGIN ");
        userSQL.append(escapeSqlIdentifier(username));
        userSQL.append("\n\nEXEC sp_addrolemember N'db_owner', N'");
        userSQL.append(escapeSqlString(username));
        userSQL.append("'");
        return  userSQL.toString();
    }

    private void validateUsername(String username) {
        if (username == null || username.trim().isEmpty()) {
            throw new IllegalArgumentException("Username cannot be null or empty");
        }
        
        String trimmedUsername = username.trim();
        
        // Check length constraints (SQL Server identifier limits)
        if (trimmedUsername.length() < 1 || trimmedUsername.length() > 128) {
            throw new IllegalArgumentException("Username must be between 1 and 128 characters");
        }
        
        // Check for valid characters: letters, digits, underscore, at sign, number sign, dollar sign
        // First character must be letter, underscore, at sign, or number sign
        if (!trimmedUsername.matches("^[a-zA-Z_@#][a-zA-Z0-9_@#$]*$")) {
            throw new IllegalArgumentException("Username contains invalid characters. Only letters, digits, underscore, @, #, and $ are allowed. Must start with letter, underscore, @, or #");
        }
        
        // Check for SQL Server reserved words and dangerous patterns
        String upperUsername = trimmedUsername.toUpperCase();
        String[] reservedWords = {
            "SELECT", "INSERT", "UPDATE", "DELETE", "DROP", "CREATE", "ALTER", "EXEC", "EXECUTE",
            "UNION", "OR", "AND", "XP_CMDSHELL", "SP_", "XP_", "OPENROWSET", "BULK"
        };
        
        for (String reserved : reservedWords) {
            if (upperUsername.contains(reserved)) {
                throw new IllegalArgumentException("Username contains reserved SQL keywords or dangerous patterns");
            }
        }
        
        // Check for dangerous characters that could be used in injection
        if (trimmedUsername.contains("'") || trimmedUsername.contains("\"") || 
            trimmedUsername.contains(";") || trimmedUsername.contains("--") ||
            trimmedUsername.contains("/*") || trimmedUsername.contains("*/") ||
            trimmedUsername.contains("\\") || trimmedUsername.contains("[") ||
            trimmedUsername.contains("]")) {
            throw new IllegalArgumentException("Username contains dangerous characters");
        }
    }

    private void validatePassword(String password) {
        if (password == null || password.isEmpty()) {
            throw new IllegalArgumentException("Password cannot be null or empty");
        }
        
        // Check length constraints
        if (password.length() < 8 || password.length() > 128) {
            throw new IllegalArgumentException("Password must be between 8 and 128 characters");
        }
        
        // Check for dangerous characters that could break SQL syntax
        if (password.contains("'")) {
            throw new IllegalArgumentException("Password cannot contain single quotes");
        }
        
        // Check for SQL injection patterns
        String upperPassword = password.toUpperCase();
        String[] dangerousPatterns = {
            "';", "--", "/*", "*/", "XP_CMDSHELL", "SP_CONFIGURE", 
            "OPENROWSET", "BULK", "EXEC", "EXECUTE"
        };
        
        for (String pattern : dangerousPatterns) {
            if (upperPassword.contains(pattern)) {
                throw new IllegalArgumentException("Password contains dangerous SQL patterns");
            }
        }
        
        // Ensure password contains only printable ASCII characters (excluding single quote)
        if (!password.matches("^[\\x20-\\x7E&&[^']]*$")) {
            throw new IllegalArgumentException("Password contains invalid characters. Only printable ASCII characters (except single quote) are allowed");
        }
    }

    private String escapeSqlIdentifier(String identifier) {
        // SQL Server identifier escaping using square brackets
        // Double any existing closing brackets
        return "[" + identifier.replace("]", "]]") + "]";
    }

    private String escapeSqlString(String value) {
        // Escape single quotes by doubling them
        return value.replace("'", "''");
    }

    private String userSqlForOracle(String username, String password) {
        validateUsername(username);
        validatePassword(password);
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("CREATE USER ");
        sql.append(escapeOracleIdentifier(username));
        sql.append(" IDENTIFIED BY \"");
        sql.append(escapeOracleString(password));
        sql.append("\"");
        sql.append(" profile DEFAULT ");
        sql.append(" account unlock ");
        System.out.println(sql.toString());
        return  sql.toString();
    }

    private String escapeOracleIdentifier(String identifier) {
        // Oracle identifier escaping using double quotes
        return "\"" + identifier.replace("\"", "\"\"") + "\"";
    }

    private String escapeOracleString(String value) {
        // For Oracle, escape double quotes in password strings
        return value.replace("\"", "\"\"");
    }

    private void showError(String errorMessage) {
        JOptionPane.showMessageDialog(createNewDatabaseGUI,
                errorMessage,
                "Error",
                JOptionPane.ERROR_MESSAGE);
    }

    private void createDatabaseTablesFromHibernateFiles(ConnectionSettings connectionSettings) {
        try {
            Log.appendLog("Creating database tables from hibernate file...\n");
            SessionFactory sessionFactory = DatabaseConnection.getSessionFactoryConfigurationForDBCreate(connectionSettings);
            sessionFactory.close();
            Log.appendLog("The tables from hibernate files have been created successfully.\n");
        } catch (Exception e) {
            Log.appendLog("Error to creating database tables for hibernate file : "+ e.getMessage(), e);
        }
    }

    private void getDatabaseCreateSummary(ConnectionSettings connectionSettings){
        try {
            Log.appendLog("\n\n Generating table creation summary from hibernate file. It will take few minutes. \n");

            Log.appendLog("Reading newly created table's name from the database "+connectionSettings.getDatabaseName()+".\n");
            List<String> databaseTableNameList = getDatabaseTableList(connectionSettings);

            Log.appendLog("Reading table's name from hibernate files.\n");
            List<String> hibernetTableNameList = getDatabaseTablesFromHibernetFiles();

            Log.appendLog("Table creation summary from hibernate file: \n");
            Log.appendLog("Total hibernate file : "+hibernetTableNameList.size()+" \n");
            Log.appendLog("Total successfully created table from hibernate file: "+databaseTableNameList.size()+" \n");
            Log.appendLineBreak();
            Log.appendLog("The following tables are created successfully from hibernate files:");
            printList(databaseTableNameList);

            Log.appendLog("\n\n\nThe following tables are failed to create from hibernate files:");
            hibernetTableNameList.removeAll( databaseTableNameList );
            printList(hibernetTableNameList);

        }catch (Exception e){
            Log.appendLog("Error to generate database creating summary from hibernate file : "+ e.getMessage(), e);
        }
    }

    private List<String> getDatabaseTableList (ConnectionSettings connectionSettings) throws Exception{
        if(connectionSettings == null) {
            throw new Exception("no connection");
        }

        List<String> tableNameList = new ArrayList<>();

        try {
            Connection connection = DatabaseConnection.makeConnection(connectionSettings);
            DatabaseMetaData metadata = connection.getMetaData();
            String[] types = {"TABLE"};

            String dbType = connectionSettings.getDatabaseType();
            String schemaName = null;
            String catalogName = null;
            if("ORACLE".equalsIgnoreCase(dbType)){
                schemaName = connection.getSchema();
                catalogName = connection.getCatalog();
            }

            ResultSet tableResults = metadata.getTables(catalogName, schemaName, null, types);

            while (tableResults.next()) {
                String tableName =  tableResults.getString(3);
                tableNameList.add(tableName);
            }
        } catch (Exception e) {
            e.printStackTrace();
            Log.appendLog("Error occurred while fetching database properties", e);
        }

        return tableNameList;
    }

    private List<String>  getDatabaseTablesFromHibernetFiles(){
        List<String> hibernetTableNameList = new ArrayList<>();
        List<File> list = new ArrayList<>();

        try {
            //finding TipQADataModel-x.x.x.jar file on behalf of DomainBase class
            String folderPath = getJarFilePath(DomainBase.class);

            if (Settings.os.contains("linux")) {
                folderPath = folderPath.replaceAll("\\\\", "/");
            }
            File file = new File(folderPath);
            if (!file.exists()) {
                showError("Directory Not Found: " + folderPath);
                return hibernetTableNameList;
            }

            String xmlFolderPath = null;
            final String domainPath = "com/tiptech/tipqadatamodel/domain";

            if (file.getName().toLowerCase().contains("tipqadatamodel")) {
                xmlFolderPath = Settings.directory + "\\WEB-INF\\domainXmlFiles";
                if (Settings.os.contains("linux")) {
                    xmlFolderPath = xmlFolderPath.replaceAll("\\\\", "/");
                }
                File createDir = new File(xmlFolderPath);
                boolean sucessfullyCreatedDir = createDir.mkdirs();
                if(!sucessfullyCreatedDir) {
                    showError(Settings.os.contains("linux") ? Settings.ErrorMessage.PERMISSION_ERROR_LINUX.getValue() :
                            Settings.ErrorMessage.PERMISSION_ERROR_WINDOWS.getValue());
                }
                final JarFile jar = new JarFile(file);
                final Enumeration<JarEntry> entries = jar.entries();
                while (entries.hasMoreElements()) {
                    JarEntry entry = entries.nextElement();
                    final String name = entry.getName();
                    final String pathName = name.replaceAll("/", "\\\\");
                    final String fileName = pathName.substring(pathName.lastIndexOf("\\") + 1);
                    String xmlFilePath = xmlFolderPath + File.separator + fileName;
                    if (Settings.os.contains("linux")) {
                        xmlFilePath = xmlFilePath.replaceAll("\\\\", "/");
                    }
                    if ((name.startsWith(domainPath + "/")) && (name.endsWith("xml"))) { //filter according to the path
                        System.out.println(name);
                        try (InputStream inputStream = jar.getInputStream(entry);
                             FileOutputStream outputStream = new FileOutputStream(xmlFilePath);) {
                            int fileData = inputStream.read();
                            while (fileData != -1) {
                                outputStream.write(fileData);
                                fileData = inputStream.read();
                            }
                        } catch(Exception ex) {
                            Log.appendLog("Cannot read/write file: " + fileName, ex);
                            ex.printStackTrace();
                        }
                    }
                }
                jar.close();
            }
            if (xmlFolderPath == null) {
                showError("TipQaDataModel.jar Not Found");
                return hibernetTableNameList;
            }
            File domainFolder = new File(xmlFolderPath);
            if (!domainFolder.exists()) {
                showError("Directory Not Found: " + domainFolder);
            }

            File[] listofHbmFiles = domainFolder.listFiles();
            if (listofHbmFiles == null) {
                showError("No Files to Compare");
                return hibernetTableNameList;
            }
            for (File hbmFile : listofHbmFiles) {
                if (hbmFile.isFile()) {
                    String[] fileExtension = hbmFile.getName().split("\\.");
                    if (fileExtension[fileExtension.length - 1].equals("xml") &&
                            !("DmTaskCode.hbm.xml".equals(hbmFile.getName())) && //This file is being compared as GTaskCode
                            !("GEscalationDocument.hbm.xml".equals(hbmFile.getName())) && //This file is being compared as DmDocument
                            !("GEscalationDocumentHist.hbm.xml".equals(hbmFile.getName())) && //This file is being compared as DmDocumentHist
                            !("GEscalationDocumentToKeyword.hbm.xml".equals(hbmFile.getName()))) { //This files is being compared as DmDocumentToKeyword

                        list.add(hbmFile);
                    }
                }
            }

            long totalScriptDone = list.parallelStream().peek( hbmFile ->{
                try{
                    DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
                    DocumentBuilder builder = factory.newDocumentBuilder();
                    Document doc = builder.parse(hbmFile);
                    doc.getDocumentElement().normalize();
                    Element classNode = (Element) doc.getElementsByTagName("class").item(0);
                    String tableName = classNode.getAttribute("table");
                    hibernetTableNameList.add(tableName);
                }catch (Exception e){
                    Log.appendLog("Error parsing HBM file: " + hbmFile, e);
                    e.printStackTrace();
                }
            }).count();

            System.out.println("Total Script done: " + totalScriptDone);

        }catch (Exception e){
            e.printStackTrace();
            Log.appendLog("Error occurred while fetching tables from hibernate files.\n", e);
        }

        return hibernetTableNameList;
    }

    private void printList(List<String> list){
        for(String element : list){
            Log.appendLog(element);
        }
    }

    private String getJarFilePath(Class clazz) {
        String url = "";
        try{
            String me = clazz.getName().replace(".", "/")+".class";
            URL dirURL = clazz.getClassLoader().getResource(me);

            if (dirURL.getProtocol().equals("jar")) {
                url = dirURL.getPath().substring(5, dirURL.getPath().indexOf("!")); //strip out only the JAR file
            }
        }catch (Exception e){
            e.printStackTrace();
            Log.appendLog("Error occurred while generating the jar file path.\n", e);
        }

        return url;
    }

    private boolean dropDatabaseOnUnsuccessfulDatabaseCreation(Connection connection, ConnectionSettings connectionSettings,
                                                               String dbaUsername, String dbaPassword, String dbName) {
        String databaseType = connectionSettings.getDatabaseType();
        String databaseName = dbName;
        String username = connectionSettings.getUserName();

        boolean isSuccess = false;
        try {
            if ("mssql".equalsIgnoreCase(databaseType)) {
                DatabaseConnection.runSql(connection, "use master");
                DatabaseConnection.runSql(connection, "alter database " + databaseName + " set single_user with rollback immediate");
                DatabaseConnection.runSql(connection, "drop database " + databaseName);
                isSuccess = true;
            } else {
                ProcessBuilder processBuilder = new ProcessBuilder();
                Process proc;

                String serverName = getServerNameFromConnectionSettings(databaseType, connectionSettings);
                String sqlCommand = "sqlplus " + dbaUsername + "/" + dbaPassword + "@" + serverName;

                if (Settings.os.contains("win")) {
                    processBuilder.command("cmd.exe", "/c", sqlCommand);
                } else {
                    processBuilder.command("bash", "-c", sqlCommand);
                }

                proc = processBuilder.start();
                BufferedReader stdInput = new BufferedReader(new InputStreamReader(proc.getInputStream()));
                BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(proc.getOutputStream()));
                writer.newLine();

                String deleteUserSql = getScriptToDeleteOracleUser(username);
                System.out.println(deleteUserSql);
                writer.write(deleteUserSql);
                writer.newLine();

                writer.write("DROP USER " + username + " CASCADE;");
                writer.newLine();

                writer.write("exit;");
                writer.newLine();

                writer.close();

                String s = null;
                while ((s = stdInput.readLine()) != null) {
                    System.out.println(s);
                    if (s.toLowerCase().contains("user dropped")) {
                        isSuccess = true;
                    }
                }
            }
        } catch (Exception ex) {
            isSuccess = false;
            Log.appendLog("Error occurred while dropping database: " + ex.getMessage());
        }
        return isSuccess;
    }

    private String getScriptToDeleteOracleUser(String username) {
        String sql = "BEGIN\n";
        sql = sql.concat("  FOR r IN (select sid,serial# from v$session where username='" + username + "')\n");
        sql = sql.concat("  LOOP\n");
        sql = sql.concat("      EXECUTE IMMEDIATE 'alter system kill session ''' || r.sid  || ',' || r.serial# || ''' immediate';\n");
        sql = sql.concat("  END LOOP;\n");
        sql = sql.concat("END;\n");
        sql = sql.concat("/");

        return sql;
    }

    public boolean isExistingDatabase(Connection connection, String databaseType, String databaseName) {
        boolean isDatabaseAlreadyExist = false;
        try {
            isDatabaseAlreadyExist = checkDatabaseExistence(connection, databaseType, databaseName);
            if (isDatabaseAlreadyExist) {
                String errorMsg = databaseName + " database/user already exists.";
                Log.appendLog(errorMsg + "\n");
                showError(errorMsg);
            }
        } catch (Exception e) {
            isDatabaseAlreadyExist = true;
            e.printStackTrace();
            Log.appendLog("Error occurred while checking database existence: " + e.getMessage());
        }
        return isDatabaseAlreadyExist;
    }

    private boolean checkDatabaseExistence(Connection connection, String databaseType, String databaseName) throws SQLException {
        boolean isDbExists = false;
        String sql = null;
        if ("mssql".equalsIgnoreCase(databaseType)) {
            sql = "select count(*) from sys.databases where name =" + "'" + databaseName + "'";
        } else if ("oracle".equalsIgnoreCase(databaseType)) {
            sql = "select count(*) from all_users where upper(username) = upper('" + databaseName + "')";
        }

        ResultSet rs = DatabaseConnection.executeSql(connection, sql);
        rs.next();
        isDbExists = rs.getInt(1) > 0;
        rs.close();

        return isDbExists;
    }

    private boolean takeConfirmationBeforeDroppingDatabase(String errorMsg, String databaseName, String username) {
        boolean isExistingDatabase = false;
        boolean isDatabaseDropConfirmed  = false;

        if (errorMsg != null) {
            errorMsg = "The database creation has failed for the following reason:\n" + errorMsg;
            showError(errorMsg);
            if (errorMsg.toLowerCase().contains("database '" + databaseName.toLowerCase() + "' already exists") ||
                    errorMsg.toLowerCase().contains("user name '" + username.toLowerCase() + "' conflicts with another user")) {
                isExistingDatabase = true;
            }
        }

        // Add confirmation logic before the drop operation
        if (errorMsg != null && !isExistingDatabase) {
            isDatabaseDropConfirmed  = showConfirmationModal("Database " + databaseName + " is about to be dropped. Confirm?");
            if (!isDatabaseDropConfirmed ) {
                Log.appendLog("The database creation has failed and database drop operation canceled.");
            }
        }
        return isDatabaseDropConfirmed;
    }

    private boolean showConfirmationModal(String message) {
        int result = JOptionPane.showConfirmDialog(createNewDatabaseGUI,
                message,
                "Confirmation",
                JOptionPane.YES_NO_OPTION);
        if (result == JOptionPane.YES_OPTION) {
            return true;
        }
        return false;
    }
}
