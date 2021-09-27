package com.tiptech.dbupdaterapplication;

import com.tiptech.dbupdaterapplication.entities.IgnoreColumnsToCompareWithHibernate;
import com.tiptech.dbupdaterapplication.entities.LegacyOnlyTables;
import com.tiptech.dbupdaterapplication.entities.TimeZoneSelectModal;
import com.tiptech.dbupdaterapplication.utils.Enums;
import org.apache.commons.io.IOUtils;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;

import javax.swing.JOptionPane;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.awt.FileDialog;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Enumeration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.StringJoiner;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.logging.Level;
import java.util.logging.Logger;


public class MainMenuActionListeners implements ActionListener {
    private MainMenu mainMenu;
    public MainMenuActionListeners(MainMenu mainMenu) {
        this.mainMenu = mainMenu;
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        String actionCommand = e.getActionCommand().toLowerCase();
        boolean hasTipQADirectory =  DbUpdaterHelper.checkTipQADirectory(mainMenu, actionCommand, true);
        Notifications.clearNotifications();
        if (hasTipQADirectory) {
            switch (actionCommand) {
                case "create":
                    new CreateNewDatabase(mainMenu);
                    break;
                case "update":
                    processUpdateDatabase();
                    break;
                case "connect":
                    try {
                        new ConnectToDatabase(mainMenu);
                    } catch (Throwable ex) {
                        Logger.getLogger(MainMenuActionListeners.class.getName()).log(Level.SEVERE, null, ex);
                    }
                    break;
                case "license":
                    processApplyLicense();
                    break;
                case "compare":
                    processCompareDatabase();
                    break;
                default:
                    break;
            }
        }
    }

    private void processApplyLicense() {
        (new DbUpdaterSwingWorker() {

            @Override
            protected Object doInBackground() throws Exception {
                mainMenu.enableDisableApplyLicenseButton(false);
                applyLicense(this);
                String res = "Finished Execution";
                return res;
            }
            @Override
            protected void process(List chunks) {
                int i = (int) chunks.get(chunks.size()-1);
                System.out.println(i);
                MainMenu.progressBar.setValue(i);
            }

            @Override
            protected void done() {
                try {
                    MainMenu.completeProgressBar();
                    mainMenu.enableDisableApplyLicenseButton(true);
                    Log.appendLineBreak();
                }
                catch (Exception e) {
                    e.printStackTrace();
                }
            }

        }).execute();
    }

    private void processCompareDatabase() {
        (new DbUpdaterSwingWorker() {

            @Override
            protected Object doInBackground() throws Exception {
                mainMenu.enableDisableCompareButton(false);
                compareDatabase(this);
                String res = "Finished Execution";
                return res;
            }
            @Override
            protected void process(List chunks) {
                int i = (int) chunks.get(chunks.size()-1);
                System.out.println(i);
                MainMenu.progressBar.setValue(i);
            }

            @Override
            protected void done() {
                try {
                    MainMenu.completeProgressBar();
                    mainMenu.enableDisableCompareButton(true);
                    Log.appendLineBreak();
                }
                catch (Exception e) {
                    e.printStackTrace();
                }
            }

        }).execute();
    }

    private void processUpdateDatabase() {
        (new DbUpdaterSwingWorker() {

            @Override
            protected Object doInBackground() throws Exception {
                mainMenu.enableDisableUpdateButton(false);
                update(this);
                String res = "Finished Execution";
                return res;
            }
            @Override
            protected void process(List chunks) {
                int i = (int) chunks.get(chunks.size()-1);
                System.out.println(i);
                MainMenu.progressBar.setValue(i);
            }

            @Override
            protected void done() {
                try {
                    MainMenu.completeProgressBar();
                    mainMenu.enableDisableUpdateButton(true);
                    Log.appendLineBreak();
                }
                catch (Exception e) {
                    e.printStackTrace();
                }
            }

        }).execute();
    }


    private void applyLicense(DbUpdaterSwingWorker swingWorker) {
        FileDialog fd = new FileDialog(mainMenu);
        String currentDirectory = Settings.directory + "\\WEB-INF\\database_scripts";
        if(Settings.os.contains("linux")) {
            currentDirectory = currentDirectory.replaceAll("\\\\","/");
        }
        fd.setDirectory(currentDirectory);
        fd.setVisible(true);
        if(!Objects.isNull(fd.getFile())) {
            String filePath = fd.getDirectory()+fd.getFile();
            try {
                Log.appendLog("Applying License");
                String content = new String(Files.readAllBytes(Paths.get(filePath)), StandardCharsets.UTF_8);
                ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
                DatabaseConnection.runSQLScripts(connectionSettings,
                        connectionSettings.getDatabaseType(), "OtherScripts", swingWorker);

                if (DatabaseConnection.TYPE_ORACLE
                        .equalsIgnoreCase(connectionSettings.getDatabaseType())) {

                    /*Running ORACLE licence with jdbc instead of sqlplus,
                    as the file content does not have 'exit' statement, 
                    which hangs the sqlplus
                    */
                    Connection connection
                            = DatabaseConnection.makeConnection(connectionSettings);
                    DatabaseConnection.runSql(connection, updateLicenseContentForOracle(content));
                    connection.close();
                } else {
                    /*Running MSSQL licence with sqlcmd as the file content 
                    have 'go' statement, which is not supported by jdbc
                    */
                    String serverName = DatabaseConnection.
                            getServerNameFromConnectionSettings(
                                    connectionSettings.getDatabaseType(),
                                    connectionSettings);
                    File file = new File(filePath);

                    DatabaseConnection.runSQLFile(connectionSettings,
                            serverName,
                            file);
                }

                Log.appendLog("License  file "
                        + fd.getFile()
                        + " applied successfully");
            } catch (IOException ex) {
                ex.printStackTrace();
                Log.appendLog("Error Running "+ fd.getFile() +":   "+ ex.getMessage(), ex);
            } catch (SQLException ex) {
                Log.appendLog("Error Running "+ fd.getFile() +":   "+ ex.getMessage(), ex);
            } catch (Exception ex) {
                if("no connection".equals(ex.getMessage())) {
                    showError("Not Connected to Database");
                    Log.appendLog("\n\nDatabase Connection Failed", ex);
                } else{
                    showError(ex.getMessage());
                }
            }
        }
    }

    private void compareDatabase(DbUpdaterSwingWorker swingWorker) throws Exception {
        MainMenu.progressBar.setIndeterminate(true);
        MainMenu.progressBar.setVisible(true);
        Log.appendLog("\n");
        Log.appendLog("Reading database properties for comparing database and hibernate files...\n\n");
        List<File> list = new ArrayList<>();

        String folderPath =  Settings.directory+ "\\WEB-INF\\lib";
        if(Settings.os.contains("linux")) {
            folderPath = folderPath.replaceAll("\\\\","/");
        }
        File libFolder = new File(folderPath);
        if(!libFolder.exists()) {
            showError(  "Directory Not Found: " + folderPath);
            return;
        }
        File[] listOfFiles = libFolder.listFiles();
        if(listOfFiles == null) {
            showError("No Files in Directory");
            return;
        }

        String xmlFolderPath = null;
        final String domainPath = "com/tiptech/tipqadatamodel/domain";

        Log.appendLog("Reading hibernate files. It will take few minutes.\n");

        //Log.appendLog("Finding domain jar.\n");
        MainMenu.progressBar.setString("Finding domain jar");
        for(File file : listOfFiles) {
            if(file.getName().toLowerCase().contains("tipqadatamodel")) {
                Log.appendLog("Domain jar is found. \n");
                Log.appendLog("Processing Domain jar. \n");
                xmlFolderPath = Settings.currentDirectory + File.separator + "domainXmlFiles";
                File xmlFolder = new File(xmlFolderPath);
                if(!xmlFolder.exists()) {
                    showError("Directory Not Found: " + xmlFolder);
                    return;
                }
                final JarFile jar = new JarFile(file);
                final Enumeration<JarEntry> entries = jar.entries();
               // Log.appendLog("Reading and copying hibernate files... \n");
                MainMenu.progressBar.setString("Copying hibernate files");
                while(entries.hasMoreElements()) {
                    JarEntry entry = entries.nextElement();
                    final String name = entry.getName();
                    final String pathName = name.replaceAll("/", "\\\\");
                    final String fileName = pathName.substring(pathName.lastIndexOf("\\")+1);
                    String xmlFilePath = xmlFolderPath + File.separator + fileName;
                    if(Settings.os.contains("linux")) {
                        xmlFilePath = xmlFilePath.replaceAll("\\\\","/");
                    } 
                    if ((name.startsWith(domainPath + "/")) && (name.endsWith("xml"))) { //filter according to the path
                        System.out.println(name);
                        try(InputStream inputStream = jar.getInputStream(entry)) {
                            String fileContent = new String(IOUtils.toByteArray(inputStream), StandardCharsets.UTF_8);
                            fileContent = fileContent.replaceFirst("<!DOCTYPE[^>]*>", "");
                            PrintWriter printWriter = new PrintWriter(xmlFilePath);
                            printWriter.print(fileContent);
                            printWriter.close();
                        } catch (IOException ex) {
                            System.out.println(ex.getMessage());
                            showError(Settings.os.contains("linux") ? Settings.ErrorMessage.PERMISSION_ERROR_LINUX.getValue() :
                                    Settings.ErrorMessage.PERMISSION_ERROR_WINDOWS.getValue() );
                            Log.appendLog("Error : "+ ex.getMessage());
                            return;
                        } catch (Exception ex) {
                            Log.appendLog("Error : "+ ex.getMessage());
                        }
                    }
                }
                jar.close();
                break;
            }
        }
        if(xmlFolderPath == null) {
            showError("TipQaDataModel.jar Not Found");
            return;
        }
        File domainFolder = new File(xmlFolderPath);
        if(!domainFolder.exists()) {
            showError("Directory Not Found: " + domainFolder);
        }

        File[] listofHbmFiles = domainFolder.listFiles();
        if(listofHbmFiles == null) {
            showError ("No Files to Compare");
            return;
        }
        for(File hbmFile : listofHbmFiles) {
            if(hbmFile.isFile()) {
                String[] fileExtension = hbmFile.getName().split("\\.");
                if (fileExtension[fileExtension.length-1].equals("xml") &&
                        !("DmTaskCode.hbm.xml".equals(hbmFile.getName())) && //This file is being compared as GTaskCode
                        !("GEscalationDocument.hbm.xml".equals(hbmFile.getName())) && //This file is being compared as DmDocument
                        !("GEscalationDocumentHist.hbm.xml".equals(hbmFile.getName())) && //This file is being compared as DmDocumentHist
                        !("GEscalationDocumentToKeyword.hbm.xml".equals(hbmFile.getName()))) { //This files is being compared as DmDocumentToKeyword
                    list.add(hbmFile);
                }
            }
        }

        Log.appendLog("Reading database properties.\n");
        Map<String, HashMap<String, DatabaseColumnProperties> > sourceDatabase =  getSourceDatabaseProperties ();
        List<String> tableMismatch = new ArrayList<>();


        ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
        String databaseType = connectionSettings.getDatabaseType();
        Log.appendLog("Comparing database properties for the database "+connectionSettings.getDatabaseName()+" and hibernates files.\n");

        MainMenu.initiateProgressBar(list.size());
        AtomicInteger counter = new AtomicInteger();

        list.forEach((file) -> {
            try {
                DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
                DocumentBuilder builder = factory.newDocumentBuilder();
                Document doc = builder.parse(file);
                doc.getDocumentElement().normalize();
                Element classNode = (Element) doc.getElementsByTagName("class").item(0);
                String tableName = classNode.getAttribute("table");


                NodeList propertyList =  classNode.getElementsByTagName("property");
                List<DatabaseColumnProperties> columnsList =  new ArrayList<>();

                NodeList idList = classNode.getElementsByTagName("id");
                NodeList compositeIdList = classNode.getElementsByTagName("composite-id");
                NodeList manyToOneList = classNode.getElementsByTagName("many-to-one");
                NodeList versionList = classNode.getElementsByTagName("version");
                int columnCount = 1;

                if(idList.getLength() > 0) {
                    Element id = (Element) idList.item(0);
                    DatabaseColumnProperties idProperty = getPropertiesFromElement(id);
                    if(idProperty != null) {
                        idProperty.setIdColumn(true);
                        columnsList.add(idProperty);
                    }
                }
                
                if(compositeIdList.getLength() > 0) {
                    Element compositeId = (Element) compositeIdList.item(0);
                    NodeList keyPropertyList = compositeId.getElementsByTagName("key-property");
                    for(int i = 0; i < keyPropertyList.getLength(); i++) {
                        Element keyPropertyElement = (Element) keyPropertyList.item(i);
                        DatabaseColumnProperties keyProperty = getKeyPropertiesFromElement(keyPropertyElement);
                        if(keyProperty != null) {
                            keyProperty.setIdColumn(true);
                            columnsList.add(keyProperty);
                        } else {
                            keyProperty = getPropertiesFromElement(keyPropertyElement);
                            if(keyProperty != null) {
                                keyProperty.setIdColumn(true);
                                columnsList.add(keyProperty);
                            }
                        }
                    }
                    
                    //When the key column is foreign key
                    NodeList manyToOnekeyPropertyList = 
                            compositeId.getElementsByTagName("key-many-to-one");
                    for(int i = 0; i < manyToOnekeyPropertyList.getLength(); i++) {
                        Element element = 
                                (Element) manyToOnekeyPropertyList.item(i);
                        DatabaseColumnProperties keyProperty = 
                                getKeyPropertiesFromElement(element);
                        if(keyProperty != null) {
                            keyProperty.setForeignKey(true);
                            columnsList.add(keyProperty);
                        } 
                        else{
                            keyProperty = getPropertiesFromElement(element);
                            if(keyProperty != null) {
                                keyProperty.setForeignKey(true);
                                columnsList.add(keyProperty);
                            }
                        }
                    }
                }
                
                if(manyToOneList.getLength() > 0) {
                    for(int k=0;k<manyToOneList.getLength();k++){
                        Element manyToOneRecord = (Element) manyToOneList.item(k);
                        DatabaseColumnProperties manyToOneProperty = 
                                getPropertiesFromElement(manyToOneRecord);
                        if(manyToOneProperty != null) {
                            manyToOneProperty.setForeignKey(true);
                            columnsList.add(manyToOneProperty);
                        }
                    }
                }
                
                if(versionList.getLength() > 0) {
                    Element versionRecord = (Element) versionList.item(0);
                    DatabaseColumnProperties versionProperty = getPropertiesFromElement(versionRecord);
                    if(versionProperty != null) {
                        columnsList.add(versionProperty);
                    }
                }

                for(int i = 0; i < propertyList.getLength();i++) {
                    Element columnElement = (Element) propertyList.item(i);
                    columnsList.add(getPropertiesFromElement(columnElement));
                }

                List<String> misMatchList  = new ArrayList<>();
                //Log.appendLog("Comparing table: " + tableName + "\n");
                HashMap<String, DatabaseColumnProperties> sourceColumnProperty =  sourceDatabase.get(tableName);
                if(sourceColumnProperty == null) {
                    tableMismatch.add(tableName);
                    return;
                } else {

                    for (DatabaseColumnProperties properties : columnsList) {
                        DatabaseColumnProperties sourceProperty = sourceColumnProperty.get(tableName + ":" + properties.getColumnName());
                        boolean alReadyErrorFound = false;
                        if (sourceProperty == null) {
                            misMatchList.add(columnCount + ") Column Name: " + properties.getColumnName());
                            misMatchList.add( "\t\tOnly Exist In Target Database");
                            columnCount++;
                        }                       
                        else {
                            
                            if(properties.isForeignKey()){
                                sourceColumnProperty
                                        .remove(tableName 
                                                + ":" 
                                                + properties.getColumnName());
                                continue;
                            }
                            
                            if (properties.getColumnSize() != sourceProperty.getColumnSize() &&
                                    !sourceProperty.getColmunType().toLowerCase().contains("date") && 
                                    !sourceProperty.getColmunType().toLowerCase().contains("blob") &&
                                    !sourceProperty.getColmunType().toLowerCase().contains("clob") &&
                                    !sourceProperty.getColmunType().toLowerCase().contains("float") &&
                                    sourceProperty.getColumnSize() != 2147483647 ) {
                                misMatchList.add(columnCount + ") Column Name: " + properties.getColumnName());
                                alReadyErrorFound = true;

                                misMatchList.add("\tLength Mismatch\n\t\t\tSource Column Length: " + sourceProperty.getColumnSize() + "\n\t\t\tTarget Column Length: "+ properties.getColumnSize());

                            }
                            if (properties.getNullable() != sourceProperty.getNullable()  
                                    && !properties.isIdColumn())  {
                                if(!alReadyErrorFound) {
                                    misMatchList.add( columnCount + ") Column Name" + properties.getColumnName());
                                }
                                alReadyErrorFound = true;
                                misMatchList.add("\tNull Property Mismatch\n\t\t\tSource Column Is Nullable: " + sourceProperty.getNullable() + "\n\t\t\tTarget Is Nullable: "+ properties.getNullable());

                            }
                            boolean dataTypeMismatch = false;
                            if (properties.getColmunType().toLowerCase().contains("long") ||
                                    properties.getColmunType().toLowerCase().contains("int") ||
                                    properties.getColmunType().toLowerCase().contains("short") ||
                                    properties.getColmunType().toLowerCase().contains("byte") ||
                                    properties.getColmunType().toLowerCase().contains("integer")
                            ){
                                if("mssql".equalsIgnoreCase(databaseType)) {
                                    if (!sourceProperty.getColmunType().toLowerCase().contains("numeric")) {
                                        dataTypeMismatch = true;
                                    }
                                } else {
                                    if (!sourceProperty.getColmunType().toLowerCase().contains("number")) {
                                        dataTypeMismatch = true;
                                    }                                    
                                }
                            } else if (properties.getColmunType().toLowerCase().contains("decimal")) {
                                if ("mssql".equalsIgnoreCase(databaseType)) {
                                    if (!sourceProperty.getColmunType().toLowerCase().contains("numeric") && !sourceProperty.getColmunType().toLowerCase().contains("float")) {
                                        dataTypeMismatch = true;
                                    }
                                } else {
                                    if (!sourceProperty.getColmunType().toLowerCase().contains("number") && !sourceProperty.getColmunType().toLowerCase().contains("float")) {
                                        dataTypeMismatch = true;
                                    }
                                }
                            } else if (properties.getColmunType().toLowerCase().contains("string")) {
                                if("mssql".equalsIgnoreCase(databaseType)) {
                                    if (!sourceProperty.getColmunType().toLowerCase().contains("nvarchar") && !sourceProperty.getColmunType().toLowerCase().contains("varchar")) {
                                        dataTypeMismatch = true;
                                    }
                                } else {
                                    if (!sourceProperty.getColmunType().toLowerCase().contains("varchar2") &&
                                            !sourceProperty.getColmunType().toLowerCase().contains("clob")) {
                                        dataTypeMismatch = true;
                                    }                                    
                                }
                            } else if (properties.getColmunType().toLowerCase().contains("timestamp")) {
                                if("mssql".equalsIgnoreCase(databaseType)) {
                                    if (!sourceProperty.getColmunType().toLowerCase().contains("datetime") && !sourceProperty.getColmunType().toLowerCase().contains("date")) {
                                        dataTypeMismatch = true;
                                    }
                                } else {
                                    if (!sourceProperty.getColmunType().toLowerCase().contains("date")) {
                                        dataTypeMismatch = true;
                                    }                                    
                                }
                            }
                            if(dataTypeMismatch) {
                                if(!alReadyErrorFound) {
                                    misMatchList.add( columnCount + ") Column Name" + properties.getColumnName());
                                }
                                misMatchList.add("\tData Type Mismatch\n\t\t\tSource Column Type: " + sourceProperty.getColmunType() + "\n\t\t\tTarget Column Type: "+ convertType(properties.getColmunType(), databaseType));
                            }
                            if(alReadyErrorFound) {
                                columnCount++;
                            }
                            sourceColumnProperty.remove(tableName + ":" + properties.getColumnName());
                        }
                    }
                    if(!sourceColumnProperty.isEmpty()) {
                        for(String key : sourceColumnProperty.keySet()) {
                            if (!IgnoreColumnsToCompareWithHibernate.columnList.contains(key.trim().toUpperCase())) {
                                misMatchList.add(columnCount + ") Column Name: " + key.split(":")[1]);
                                misMatchList.add( "\t\tOnly Exist In Source Database");
                                columnCount++;
                            }
                        }
                    }
                }
                
                sourceDatabase.remove(tableName);
               

                if(!misMatchList.isEmpty()) {
                    String mismatch = "Comparing " + tableName + ": Found Mismatch \n\t" + String.join("\n\t", misMatchList) + "\n";
                    Log.appendLog(mismatch);
                } else {
                    String log = "Comparing " + tableName + ": Passed";
                    Log.appendLog(log+"\n");
                }
            }
            catch (Exception ex) {
                Log.appendLog("File Parsing Error " + file.getName(), ex);
                ex.printStackTrace();
            } finally {
                counter.getAndIncrement();
                swingWorker.publish(counter.get());
            }
        });

        if(!tableMismatch.isEmpty()) {
            String mismatch = "Tables Found Only In the hibernates, but not in the database \n\t" + String.join("\n\t", tableMismatch) +"\n";
            Log.appendLog(mismatch);
        }
        if(!sourceDatabase.isEmpty()) {
            StringJoiner mismatch  = new StringJoiner("");
            for(String tableName : sourceDatabase.keySet()) {
                if (!LegacyOnlyTables.tableList.contains(tableName.trim().toUpperCase())) {
                    char c = tableName.charAt(0);
                    if( Character.isUpperCase(c) && !tableName.toLowerCase().startsWith("old_") &&  !"sql_update".equalsIgnoreCase(tableName)) {
                        mismatch.add("\n\t"+ tableName);
                    }
                }
            }

            if (mismatch.length() > 0) {
                Log.appendLog("Tables Found Only In Database, but not in the hibernate" + mismatch.toString());
            }
        }
        
        Log.appendLog("\nComparing database table has been completed.\n");
    }


    private Map<String, HashMap<String, DatabaseColumnProperties> > getSourceDatabaseProperties () {
        ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
        HashMap<String, HashMap<String,DatabaseColumnProperties> > databaseProperties = new HashMap<>();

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


            Log.appendLog("Fetching properties of tables from connected database.\n");
            while (tableResults.next()) {
                String tableName =  tableResults.getString(3);
                MainMenu.progressBar.setString("Reading table properties " + tableName);
                ResultSet columnResultSet = metadata.getColumns(catalogName, schemaName, tableName, null);
                HashMap<String, DatabaseColumnProperties>  tableProperTies = new HashMap<>();
                while (columnResultSet.next()) {
                    String columnName = columnResultSet.getString("COLUMN_NAME").toUpperCase();
                    String columnType = columnResultSet.getString("TYPE_NAME");
                    int columnSize = columnResultSet.getInt("COLUMN_SIZE");
                    int isNullable = columnResultSet.getInt("NULLABLE");
                    tableProperTies.put(tableName +":" +columnName, new DatabaseColumnProperties(columnName,columnSize,columnType,  isNullable == 1 ));
                }
                databaseProperties.put(tableName, tableProperTies);
                columnResultSet.close();
            }
        } catch (Exception e) {
            System.out.println(e.getMessage());
            Log.appendLog("Error occurred while fetching database properties.\n", e);
            databaseProperties = null;
        }
        return databaseProperties;
    }




    private DatabaseColumnProperties getPropertiesFromElement(Element columnElement) {
        try {
            String dataType = columnElement.getAttribute("type");
            Element c = (Element) columnElement.getElementsByTagName("column").item(0);
            String columnName = c.getAttribute("name");
            String columnSize = null;
            if (dataType.toLowerCase().contains("integer") ||
                dataType.toLowerCase().contains("int") ||
                dataType.toLowerCase().contains("byte") ||
                dataType.toLowerCase().contains("decimal") ||
                dataType.toLowerCase().contains("long") ||
                dataType.toLowerCase().contains("short") ||
                dataType.toLowerCase().contains("boolean") )
            {
                columnSize = c.getAttribute("precision");
            } else {
                columnSize = c.getAttribute("length");
            }
            boolean isNullable = c.getAttribute("not-null").isEmpty() || "false".equals(c.getAttribute("not-null"));

            if (columnSize.isEmpty()) {
                columnSize = "0";
            }
            return new DatabaseColumnProperties(columnName, Integer.parseInt(columnSize), dataType, isNullable);
        } catch (Exception e) {
            e.printStackTrace();
            Log.appendLog("Error occurred while fetching properties for a table from parsed hibernate file.\n", e);
            return  null;
        }
    }
    
    private DatabaseColumnProperties getKeyPropertiesFromElement(Element columnElement) {
        try {
            String columnName = columnElement.getAttribute("column");
            if(columnName.length() > 0){
                String dataType = columnElement.getAttribute("type");
                String columnSize = null;
                if (dataType.toLowerCase().contains("integer") ||
                    dataType.toLowerCase().contains("int") ||  
                    dataType.toLowerCase().contains("byte") ||     
                    dataType.toLowerCase().contains("decimal") ||
                    dataType.toLowerCase().contains("long") ||
                    dataType.toLowerCase().contains("short") ||
                    dataType.toLowerCase().contains("boolean") )
                {
                    columnSize = columnElement.getAttribute("precision");
                } else {
                    columnSize = columnElement.getAttribute("length");
                }
                boolean isNullable = columnElement.getAttribute("not-null").isEmpty();

                if (columnSize.isEmpty()) {
                    columnSize = "0";
                }
                return new DatabaseColumnProperties(columnName, Integer.parseInt(columnSize), dataType, isNullable);
            } else {
                return null;
            }
        } catch (Exception e) {
            e.printStackTrace();
            Log.appendLog("Error occurred while fetching key properties from parsed hibernate file.\n", e);
            return  null;
        }
    }

    private boolean update(DbUpdaterSwingWorker swingWorker) {
        ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
        try {
            String timeZoneScriptFileName = connectionSettings.getDatabaseType().equals(Enums.DATABASE_TYPE.ORACLE.getValue()) ?
                    "o210902b" : "m210902b";
            if(!SQLQueryHelper.isScriptAlreadyExecuted(connectionSettings, timeZoneScriptFileName, "10.0.0.16")) {
                String severTimeZoneOffset = SQLQueryHelper.getDBTimeZoneOffset(connectionSettings);
                DatabaseConnection.severTimeZoneId = TimeZoneSelectModal.showModal(severTimeZoneOffset);
            }
            DatabaseConnection.runSQLScripts(connectionSettings,connectionSettings.getDatabaseType(),"Update", swingWorker);
            Log.appendLog("Database update process has been completed.");
            return true;
        } catch (Exception ex) {
            if(ex.getMessage().contains("Directory Not Found")) {
                JOptionPane.showMessageDialog(mainMenu,
                        ex.getMessage(),
                        "Error",
                        JOptionPane.ERROR_MESSAGE);
                Log.appendLog("Error Updating ", ex);
            } else if(!ex.getMessage().contains("SQL Error")) {
                Log.appendLog("Connection Rejected", ex);
            }
            return false;
        } finally {
            Notifications.showNotification();
        }
    }

    private void showError(String errorMessage) {
        JOptionPane.showMessageDialog(mainMenu,
                errorMessage,
                "Error",
                JOptionPane.ERROR_MESSAGE);
        return;
    }

    private String convertType(String type, String databaseType) {
        if(type.toLowerCase().contains("long") ||
            type.toLowerCase().contains("short") ||
            type.toLowerCase().contains("numeric") ||
            type.toLowerCase().contains("decimal")) {
             if("mssql".equalsIgnoreCase(databaseType)) {
                 return "NUMERIC";
             } else {
                 return "NUMBER";
             }
        }

        if(type.toLowerCase().contains("time")) {
            if("mssql".equalsIgnoreCase(databaseType)) {
                return "DATETIME";
            } else {
                return "DATE";
            }
        }

        if(type.toLowerCase().contains("string") || type.toLowerCase().contains("bool")) {
            if(type.toLowerCase().contains("time")) {
                return "NVARCHAR";
            } else {
                return "VARCHAR2";
            }
        }
        return "";
    }

    private String updateLicenseContentForOracle(String sql){
        return "BEGIN " + sql + " END;";
    }

}
