package com.tiptech.dbupdaterapplication;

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
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.*;


public class MainMenuActionListeners implements ActionListener {
    private MainMenu mainMenu;

    public MainMenuActionListeners(MainMenu mainMenu) {
        this.mainMenu = mainMenu;
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        switch (e.getActionCommand().toLowerCase()) {
            case "create":
                new CreateNewDatabase(mainMenu);
                break;
            case "update":
                update();
                mainMenu.checkVersion();
                break;
            case "connect":
                new ConnectToDatabase(mainMenu);
                break;
            case "license":
                applyLicense();
                break;
            case "compare":
                compareDatabase();
                break;
            default:
                break;
        }
    }


    private void applyLicense() {
        FileDialog fd = new FileDialog(mainMenu);
        String currentDirectory = Settings.directory + "\\WEB-INF\\database_scripts";
        if(Settings.os.contains("linux")) {
            currentDirectory = currentDirectory.replaceAll("\\\\","/");
        }
        fd.setDirectory(currentDirectory);
        fd.setVisible(true);
        if(!Objects.isNull(fd.getFile())) {
            String filePath = fd.getDirectory()+fd.getFile();
            //if(Settings)
            try {
                Log.appendLog("Applying License");
                String content = new String(Files.readAllBytes(Paths.get(filePath)), StandardCharsets.UTF_8);
                ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
                Connection connection = DatabaseConnection.makeConnection(connectionSettings);
                DatabaseConnection.runSql(connection,content);
                connection.close();
                Log.appendLog("License Applied");
            } catch (IOException ex) {
                ex.printStackTrace();
            } catch (SQLException ex) {
                Log.appendLog("Error Running "+ fd.getFile() +":   "+ ex.getMessage());
            } catch (Exception ex) {
                if("no connection".equals(ex.getMessage())) {
                    showError("Not Connected to Database");
                }
                Log.appendLog("\n\nDatabase Connection Failed");
            }
        }
    }

    private void compareDatabase() {
        Log.appendLog("Reading Database Properties\n\n");
        List<File> list = new ArrayList<>();

        String folderPath =  Settings.directory+ "\\WEB-INF\\lib";
        if(Settings.os.contains("linux")) {
            folderPath = folderPath.replaceAll("\\\\","/");
        }
        File libFolder = new File(folderPath);
        if(!libFolder.exists()) {
            showError(  folderPath+"Directory Not Found");
            return;
        }
        File[] listOfFiles = libFolder.listFiles();
        if(listOfFiles == null) {
            showError("No Files in Directory");
            return;
        }

        String domainlFolderPath = null;

        for(File file : listOfFiles) {
            //System.out.println(file.getName());
            if(file.getName().toLowerCase().contains("tipqadatamodel")) {
                domainlFolderPath = file.getAbsolutePath() + "\\com\\tiptech\\tipqadatamodel\\domain";
                if(Settings.os.contains("linux")) {
                    domainlFolderPath = domainlFolderPath.replaceAll("\\\\","/");
                }
                break;
            }
        }
        if(domainlFolderPath == null) {
            showError("TipQaDataModel.jar Not Found");
            return;
        }
        File domainFolder = new File(domainlFolderPath);
        if(!domainFolder.exists()) {
            showError(domainFolder+ "Directory Not Found");
        }

        File[] listofHbmFiles = domainFolder.listFiles();
        if(listofHbmFiles == null) {
            showError ("No Files to Compare");
            return;
        }
        for(File hbmFile : listofHbmFiles) {
            //System.out.println(hbmFiles.getName());
            if(hbmFile.isFile()) {
                String[] fileExtension = hbmFile.getName().split("\\.");
                if (fileExtension[fileExtension.length-1].equals("xml")) {
                    System.out.println(hbmFile.getName());
                    list.add(hbmFile);
                }
            }
        }



        HashMap<String, HashMap<String, DatabaseColumnProperties> >  sourceDatabase =  getSourceDatabaseProperties ();
        System.out.println("Source Database Read Done");

        //HashMap<String, HashMap<String,DatabaseColumnProperties> > databaseProperties = new HashMap<>();



        List<String> tableMismatch = new ArrayList<>();

        Log.appendLog("Comparing Database");

        long totalScriptDone = list.parallelStream().peek( file ->{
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
                int columnCount = 1 ;

                if(idList.getLength() > 0) {
                    Element id = (Element) idList.item(0);
                    DatabaseColumnProperties idProperty = getPropertiesFromElement(id);
                    if(idProperty!=null) {
                        columnsList.add(idProperty);
                    }
                }

                for(int i = 0; i < propertyList.getLength();i++) {
                    Element columnElement = (Element) propertyList.item(i);
                    columnsList.add(getPropertiesFromElement(columnElement));
                }

                List<String> misMatchList  = new ArrayList<>();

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
                            misMatchList.add( "\t\tOnly Exist In Source Database");
                            columnCount++;
                        } else {

                            if (properties.getColumnSize() != sourceProperty.getColumnSize() && !sourceProperty.getColmunType().toLowerCase().contains("date") && sourceProperty.getColumnSize() != 2147483647 ) {
                                misMatchList.add(columnCount + ") Column Name: " + properties.getColumnName());
                                alReadyErrorFound = true;

                                misMatchList.add("\tLength Mismatch\n\t\t\tSource Column Length: " + sourceProperty.getColumnSize() + "\n\t\t\tTarget Column Length: "+ properties.getColumnSize());

                            }
                            if (properties.getNullable() != sourceProperty.getNullable()  && !properties.getColumnName().toLowerCase().contains("pk") )  {
                                if(!alReadyErrorFound) {
                                    misMatchList.add( columnCount + ") Column Name" + properties.getColumnName());
                                }
                                alReadyErrorFound = true;
                                misMatchList.add("\tNull Property Mismatch\n\t\t\tSource Column Is Nullable: " + sourceProperty.getNullable() + "\n\t\t\tTarget Is Nullable: "+ properties.getNullable());

                            }
                            boolean dataTypeMismatch = false;
                            if (properties.getColmunType().toLowerCase().contains("long") ||
                                    properties.getColmunType().toLowerCase().contains("int") ||
                                    properties.getColmunType().toLowerCase().contains("decimal") ||
                                    properties.getColmunType().toLowerCase().contains("short")
                            ){
                                if (!sourceProperty.getColmunType().contains("numeric")
                                ) {
                                    dataTypeMismatch = true;
                                }
                            } else if (properties.getColmunType().toLowerCase().contains("string")) {
                                if (!sourceProperty.getColmunType().contains("varchar")) {
                                    dataTypeMismatch = true;
                                }
                            } else if (properties.getColmunType().toLowerCase().contains("timestamp")) {
                                if (!sourceProperty.getColmunType().contains("datetime")) {
                                    dataTypeMismatch = true;
                                }
                            }
                            if(dataTypeMismatch) {
                                if(!alReadyErrorFound) {
                                    misMatchList.add( columnCount + ") Column Name" + properties.getColumnName());
                                }
                                misMatchList.add("\tData Type Mismatch\n\t\t\tSource Column Type: " + sourceProperty.getColmunType() + "\n\t\t\tTarget Column Type: "+ convertType(properties.getColmunType()));
                            }
                            if(alReadyErrorFound) columnCount++;
                            sourceColumnProperty.remove(tableName + ":" + properties.getColumnName());
                        }
                    }
                    if(!sourceColumnProperty.isEmpty()) {
                        for(String key : sourceColumnProperty.keySet()) {
                            misMatchList.add(columnCount + ") Column Name: " + key);
                            misMatchList.add( "\t\tOnly Exist In Target Database");
                            columnCount++;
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
                Log.appendLog("Parsing Error " + file.getName());
                System.out.println("Parsing Error " + file.getName());
            }
        }).count();

        if(!tableMismatch.isEmpty()) {
            String mismatch = "Tables Found Only In Target database \n\t" + String.join("\n\t", tableMismatch) +"\n";
            Log.appendLog(mismatch);
        }
        if(!sourceDatabase.isEmpty()) {
            //String mismatch =  ;
            //StringBuilder tables = new StringBuilder("4096");
            StringJoiner mismatch  = new StringJoiner("Tables Found Only In Source database");
            for(String tableName : sourceDatabase.keySet()) {
                char c = tableName.charAt(0);
                if( Character.isUpperCase(c) ) {
                    mismatch.add("\n\t"+ tableName);
                }
            }
            Log.appendLog(mismatch.toString());
        }
//        System.out.println("Total Done" + totalScriptDone);
    }


    private HashMap<String, HashMap<String, DatabaseColumnProperties> > getSourceDatabaseProperties () {
        ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
        HashMap<String, HashMap<String,DatabaseColumnProperties> > databaseProperties = new HashMap<>();

        try {
            Connection connection = DatabaseConnection.makeConnection(connectionSettings);
            DatabaseMetaData metadata = connection.getMetaData();
            String[] types = {"TABLE"};
            ResultSet tableResults = metadata.getTables(null, null, "%", types);


            while (tableResults.next()) {
                String tableName =  tableResults.getString(3);
                ResultSet columnResultSet = metadata.getColumns(null, null, tableName, null);
                HashMap<String, DatabaseColumnProperties>  tableProperTies = new HashMap<>();
                while (columnResultSet.next()) {
                    String columnName = columnResultSet.getString("COLUMN_NAME");
                    String columnType = columnResultSet.getString("TYPE_NAME");
                    int columnSize = columnResultSet.getInt("COLUMN_SIZE");
                    int isNullable = columnResultSet.getInt("NULLABLE");
                    tableProperTies.put(tableName +":" +columnName, new DatabaseColumnProperties(columnName,columnSize,columnType,  isNullable == 1 ));
                }
                databaseProperties.put(tableName, tableProperTies);
            }
        } catch (Exception e) {
            System.out.println(e.getMessage());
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
                dataType.toLowerCase().contains("decimal") ||
                dataType.toLowerCase().contains("long") ||
                dataType.toLowerCase().contains("short") ||
                dataType.toLowerCase().contains("boolean") )
            {
                columnSize = c.getAttribute("precision");
            } else {
                columnSize = c.getAttribute("length");
            }
            boolean isNullable = c.getAttribute("not-null").isEmpty();

            if (columnSize.isEmpty()) {
                columnSize = "0";
            }
            return new DatabaseColumnProperties(columnName, Integer.parseInt(columnSize), dataType, isNullable);
        } catch (Exception e) {
            //System.out.println(e.getMessage());
            return  null;
        }
    }

    private void update() {
        ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
        try {
            DatabaseConnection.runSQLScripts(connectionSettings,connectionSettings.getDatabaseType(),"Update");
        } catch (Exception ex) {
            if("Directory Not Found".equals(ex.getMessage())) {
                JOptionPane.showMessageDialog(mainMenu,
                        ex.getMessage(),
                        "Error",
                        JOptionPane.ERROR_MESSAGE);
                Log.appendLog("Error Updating " + ex.getMessage());
                return;
            }
            Log.appendLog("Connection Rejected");
        }
    }

    private void showError(String errorMessage) {
        JOptionPane.showMessageDialog(mainMenu,
                errorMessage,
                "Error",
                JOptionPane.ERROR_MESSAGE);
        return;
    }

    private String convertType(String type) {
        if(type.toLowerCase().contains("long") ||
            type.toLowerCase().contains("short") ||
            type.toLowerCase().contains("numeric") ||
            type.toLowerCase().contains("decimal")
        ) {
            return "NUMERIC";
        }

        if(type.toLowerCase().contains("time")) {
            return "DATE";
        }

        if(type.toLowerCase().contains("string") || type.toLowerCase().contains("bool")) {
            return "NVARCHAR";
        }
        return "";
    }

}
