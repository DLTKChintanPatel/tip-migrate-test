package db.updater;

import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;

import org.w3c.dom.Node;

import javax.swing.JOptionPane;
import javax.xml.crypto.Data;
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
                new CreateNewDatabase();
                break;
            case "update":
                ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
                try {
                    //Connection connection = DatabaseConnection.makeConnection(connectionSettings);
                    DatabaseConnection.runSQLScripts(connectionSettings,connectionSettings.getDatabaseType(),"Default");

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
        String currentDirectory = Settings.directory;
        fd.setDirectory(currentDirectory+"\\database_scripts\\licenses");
        fd.setVisible(true);
        if(!Objects.isNull(fd.getFile())) {
            String filePath = fd.getDirectory()+fd.getFile();
            try {
                System.out.println(filePath);
                String content = new String(Files.readAllBytes(Paths.get(filePath)), StandardCharsets.UTF_8);
                ConnectionSettings connectionSettings = DatabaseConnection.generateConnection();
                Connection connection = DatabaseConnection.makeConnection(connectionSettings);
                DatabaseConnection.runSql(connection,content);
                connection.close();
                Log.appendLog("License Applied");
            } catch (IOException ex) {
                ex.printStackTrace();
            } catch (SQLException ex) {
                Log.appendLog("\nError Running SQL "+ ex.getMessage());
            } catch (Exception ex) {
                Log.appendLog("\n\nConnection failed");
            }
        } else {
            System.out.println("Canceled the file choice");
        }
    }

    private void compareDatabase() {
        Log.appendLog("Reading Database Properties\n\n");

        HashMap<String, HashMap<String, DatabaseColumnProperties> >  sourceDatabase =  getSourceDatabseProperties ();
        System.out.println("Source Database Read Done");

      //  HashMap<String, HashMap<String,DatabaseColumnProperties> > databaseProperties = new HashMap<>();
        String folderPath =  Settings.directory+ "\\hbm";
        File folder = new File(folderPath);
        File[] listOfFiles = folder.listFiles();

        if(listOfFiles == null) return;
        System.out.println(listOfFiles.length);
//        for(File file : listOfFiles) {
//            try {
//                DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
//                DocumentBuilder builder = factory.newDocumentBuilder();
//                Document doc = builder.parse(file);
//                doc.getDocumentElement().normalize();
//               // System.out.println(file.getName()+  "   Root element :" + doc.getDocumentElement().getNodeName());
//                Element classNode = (Element) doc.getElementsByTagName("class").item(0);
//                System.out.println(  classNode.getAttribute("table"));
////                for(int i = 0 ; i< classNode.getLength(); i++) {
////                    Node nNode = nList.item(temp);
////                }
//            } catch (Exception e) {
//
//            }
//
//        }

        List<File> list = new ArrayList<>(Arrays.asList(listOfFiles));
       // System.out.println("Reading Target Database");


        list.parallelStream().forEach( file ->{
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
                if(idList.getLength() > 0) {
                    Element id = (Element) idList.item(0);
                    columnsList.add( getPropertiesFromElement(id) );
                }

                for(int i = 0; i< propertyList.getLength();i++) {
                    Element columnElement = (Element) propertyList.item(i);
                    columnsList.add(getPropertiesFromElement(columnElement));
                }

                List<String> misMatchList  = new ArrayList<>();

                HashMap<String, DatabaseColumnProperties> sourceColumnProperty =  sourceDatabase.get(tableName);
                if(sourceColumnProperty == null) {
                    misMatchList.add("Table" + tableName + " Only Exist in Target Database");
                } else {
                    for (DatabaseColumnProperties properties : columnsList) {
                        DatabaseColumnProperties sourceProperty = sourceColumnProperty.get(tableName + ":" + properties.getColumnName());
                        if (sourceProperty == null) {
                            misMatchList.add( "Column" + properties.getColumnName() + " Only Exist In Source Database");
                        } else {
                            if (properties.getColumnSize() != sourceProperty.getColumnSize() && !sourceProperty.getColmunType().toLowerCase().contains("date") && sourceProperty.getColumnSize() != 2147483647 ) {
                                misMatchList.add("COLUMN SIZE MISMATCH : "+ properties.getColumnName() + " \n\t\t Source Column Size: " + sourceProperty.getColumnSize() +"\n\t\t " +
                                        "Target Column Size: " + properties.getColumnSize());
                            }
                            if (properties.getNullable() != sourceProperty.getNullable()  && !properties.getColumnName().toLowerCase().contains("pk") )  {
                                misMatchList.add("COLUMN NULL PROPERTY MISMATCH : "+ properties.getColumnName() + " \n\t\t Source Column Nullable : " + sourceProperty.getNullable() +"\n\t\t " +
                                        "Target Column Size: " + properties.getNullable());
                            }
                            if (properties.getColmunType().toLowerCase().contains("long") ||
                                    properties.getColmunType().toLowerCase().contains("integer") ||
                                    properties.getColmunType().toLowerCase().contains("decimal") ||
                                    properties.getColmunType().toLowerCase().contains("short")
                            ){
                                if (!sourceProperty.getColmunType().contains("numeric")) {
                                    misMatchList.add("COLUMN DATA TYPE MISMATCH  " + properties.getColumnName());
                                }
                            } else if (properties.getColmunType().toLowerCase().contains("string")) {
                                if (!sourceProperty.getColmunType().contains("varchar")) {
                                    misMatchList.add("COLUMN DATA TYPE MISMATCH  " + properties.getColumnName());
                                }
                            } else if (properties.getColmunType().toLowerCase().contains("timestamp")) {
                                if (!sourceProperty.getColmunType().contains("datetime")) {
                                    misMatchList.add("COLUMN DATA TYPE MISMATCH  " + properties.getColumnName());
                                }
                            }
                            sourceColumnProperty.remove(tableName + ":" + properties.getColumnName());
                        }
                    }
                    if(!sourceColumnProperty.isEmpty()) {
                        for(String key : sourceColumnProperty.keySet()) {
                            misMatchList.add(key.split(":")[1] + " Only Exist In Target Database");
                        }
                    }
                }

                sourceDatabase.remove(tableName);
                if(!misMatchList.isEmpty()) {
                    String mismatch = "Mismatch In  Table : " + tableName + "\n\t" + String.join("\n\t", misMatchList) + "\n";
                    Log.appendLog(mismatch);
                }

            }
            catch (Exception ex) {
                System.out.println(ex.getMessage());
            }
        });
    }

    private HashMap<String, HashMap<String, DatabaseColumnProperties> > getSourceDatabseProperties () {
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

//            for (String tableName : databaseProperties.keySet()) {
//                HashMap<String, DatabaseColumnProperties> hashMap = databaseProperties.get(tableName);
//                System.out.println(tableName+"\n");
//                System.out.println("Columns "+"\n");
//                for(String columName : hashMap.keySet()) {
//                    DatabaseColumnProperties properties = hashMap.get(columName);
//                    System.out.println( properties.getColumnName()+" "+properties.getColmunType()+" "+ properties.getColumnSize()+" "+properties.getNullable()+"\n");
//                }
//                System.out.println("\n");
//            }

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
            if (dataType.toLowerCase().contains("integer") || dataType.toLowerCase().contains("decimal") || dataType.toLowerCase().contains("long")
                ||  dataType.toLowerCase().contains("short")  ) {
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
            return  null;
        }
    }

}
