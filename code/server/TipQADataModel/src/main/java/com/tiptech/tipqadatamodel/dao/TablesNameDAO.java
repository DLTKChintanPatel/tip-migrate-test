// LINT_TAG 1CAE036946820F866FD3CAE426BE68320D8888D96A6868B1E7C61ACE1235CF5B
package com.tiptech.tipqadatamodel.dao;

import com.opencsv.CSVReader;
import com.opencsv.CSVWriter;
import com.tiptech.tipqadatamodel.dto.SqlValidationResult;
import com.tiptech.tipqadatamodel.dto.JoinInfoDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.SqlSecurityUtil;
import org.apache.commons.codec.binary.Base32;
import org.apache.commons.collections4.map.MultiKeyMap;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SessionFactory;
import org.hibernate.internal.SessionImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.Reader;
import java.sql.Blob;
import java.sql.CallableStatement;
import java.sql.Clob;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.sql.Statement;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import static java.util.Objects.isNull;

@Repository(value = "TablesNameDAO")
@Transactional
public class TablesNameDAO {
    
    final static Logger logger = LogManager.getLogger( TablesNameDAO.class );

    @Autowired
    private SessionFactory sessionFactory;
    //@Autowired
    //private TablesNameDAO tablesNameDAO;

    public List<String> getAllTablesName(String fieldName) {

        List<String> list = new ArrayList<String>();
        List<String> tableList = new ArrayList<String>();
        SessionImpl sessionImpl = (SessionImpl) sessionFactory.openSession();
        Connection connection = null;
        ResultSet resultSet = null;

        try {
            // Properly track and manage database connection
            connection = sessionImpl.getJdbcConnectionAccess().obtainConnection();

            DatabaseMetaData databaseMetaData = connection.getMetaData();
            String schemaName = connection.getSchema();
            String catalogName = connection.getCatalog();
            String tableName;
            //logger.debug( "Getting table list - catalogName: " + catalogName + ", schemaName: " + schemaName + " fieldName: " + fieldName );
            resultSet = databaseMetaData.getTables(catalogName, schemaName, null, new String[]{"TABLE"});
            while (resultSet.next()) {
                tableList.add(resultSet.getString("TABLE_NAME"));
            }
            resultSet.close();
            
            resultSet = databaseMetaData.getColumns(catalogName, schemaName, null, fieldName);
            while (resultSet.next()) {
                tableName = resultSet.getString("TABLE_NAME");
                if (tableList.contains(tableName)) {
                    list.add(tableName);
                }
            }

            // Use our helper method to close resources safely
            TablesNameDAO.close(resultSet, sessionImpl, connection);

        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            e.printStackTrace();
        } finally {
            // Close resources if they weren't already closed by the helper method
            try {
                if (resultSet != null && !resultSet.isClosed()) {
                    resultSet.close();
                }
                if (connection != null && !connection.isClosed()) {
                    connection.close();
                }
                if (sessionImpl != null && !sessionImpl.isClosed()) {
                    sessionImpl.close();
                }
            } catch (Exception e) {
                logger.error("Error closing resources in finally block: " + e.getMessage(), e);
            }
        }
        return list;
    }

    public String generateJoinString(String parentTable, JoinInfoDTO joinInfo) {
        String childTable = joinInfo.getChildTable();
        String[] childJoinColumns = joinInfo.getChildJoinColumnList();
        String[] parentJoinColumns = joinInfo.getParentJoinColumnList();
        StringBuilder joinCondition = new StringBuilder();
        for (int i = 0; i < childJoinColumns.length; i++) {
            if (i > 0) {
                joinCondition.append(" AND ");
            }
            joinCondition.append(parentTable).append(".").append(parentJoinColumns[i])
                    .append(" = ").append(childTable).append(".").append(childJoinColumns[i]);
        }
        return "LEFT JOIN " + childTable + " ON " + joinCondition.toString();
    }

    public String buildJoinCondition(String tableName, Map<String, JoinInfoDTO> linkedMap) {
        if (!linkedMap.containsKey(tableName)) {
            return "";
        }
        return generateJoinString(tableName, linkedMap.get(tableName)) + "\n" +
                buildJoinCondition(linkedMap.get(tableName).getChildTable(), linkedMap);
    }

    public String findChildTableHavingBuCol(String tableName, Map<String, JoinInfoDTO> linkedMap) {
        if (!linkedMap.containsKey(tableName)) {
            return tableName;
        }
        return findChildTableHavingBuCol(linkedMap.get(tableName).getChildTable(), linkedMap);
    }

    public boolean checkIfTableHasAnyChild(JoinInfoDTO joinInfo) {
        return joinInfo != null && !isNull(joinInfo.getChildTable());
    }

    public synchronized void generateCsvFile(String tableName, String fieldName, String fieldValue, String fileLocation) {
         generateCsvFile(tableName, fieldName, fieldValue, fileLocation, null);
    }

    public synchronized void generateCsvFile(String tableName, String fieldName, String fieldValue, String fileLocation,
                                             Map<String, JoinInfoDTO> tableRelationshipMap) {
        SessionImpl sessionImpl = (SessionImpl) sessionFactory.openSession();

        try (Connection conn = sessionImpl.getJdbcConnectionAccess().obtainConnection()){
            conn.setAutoCommit(false);
            Statement stmt = conn.createStatement();
//            logger.debug( "Getting table data: SELECT * FROM " + tableName + " WHERE " + fieldName + " = '" + fieldValue + "' " );
            JoinInfoDTO joinInfo = !isNull(tableRelationshipMap) ? tableRelationshipMap.get(tableName) : null;
            String query;
            if (isNull(joinInfo) ) {
                query = "SELECT * FROM " + tableName + " WHERE " + fieldName + " = '" + fieldValue + "' ";
            } else {
                query = "SELECT * FROM " + tableName;
                if (checkIfTableHasAnyChild(joinInfo)) {
                    String joinString =  buildJoinCondition(tableName, tableRelationshipMap);
                    String childTableHavingBuCol = findChildTableHavingBuCol(tableName, tableRelationshipMap);
                    query += " " + joinString + " WHERE " + childTableHavingBuCol + "." + fieldName + " = '" + fieldValue + "' ";
                }
            }
            ResultSet rset = stmt.executeQuery(query);

            
            ResultSetMetaData rsmd = rset.getMetaData();
            //Create File directory path
            File dir = new File(fileLocation);
            if (!dir.exists()) {
                dir.mkdir();
            }
            // Create File in above diretory with fileName
            String fileName = tableName;
            File tagFile = new File(dir, fileName + ".csv");
            if (!tagFile.exists()) {
                tagFile.createNewFile();
            }

            FileWriter fileWriter = new FileWriter(tagFile);
            //Adding table name in the csv file.
            fileWriter.append(tableName);
            //separte the line 
            fileWriter.append(System.getProperty("line.separator"));
            
            for (int i = 1; i <= rsmd.getColumnCount(); i++) {
                System.out.print(rsmd.getColumnName(i) + " ");

                fileWriter.append(rsmd.getColumnName(i));
                fileWriter.append(",");
                fileWriter.flush();

            }

            System.out.println();//to change the line
            fileWriter.append(System.getProperty("line.separator"));
//            logger.debug( "Start writing export data to the csv file." );
            CSVWriter writer = new CSVWriter(fileWriter);
//            int recordNum = 0;
            while (rset.next()) {
//                recordNum++;

                String[] arr = new String[rsmd.getColumnCount()];
                for (int i = 0; i < rsmd.getColumnCount(); i++) {
                    //OpenCsv does not handle Blob fields, so we need to convert them to a string
                    if ("BLOB".equals(rsmd.getColumnTypeName(i + 1))) {
                                  
                        if("BLOB".equals(rsmd.getColumnTypeName(i + 1))){
                            
                        Blob blobDbData = rset.getBlob(i + 1);
                        if (blobDbData != null) {
                            int blobLength = (int) blobDbData.length();
                            byte[] blobByteData = blobDbData.getBytes(1, blobLength);
                            blobDbData.free();
                            Base32 encoder = new Base32();
                            String encodedBlob = encoder.encodeToString(blobByteData);
                            arr[i] = encodedBlob;
                        } else {
                            arr[i] = "";
                            }
                        }
                    } else {
                        if("CLOB".equals(rsmd.getColumnTypeName(i + 1)) || "VARCHAR2".equals(rsmd.getColumnTypeName(i + 1)) || "NVARCHAR".equals(rsmd.getColumnTypeName(i + 1))){
                            String dbData = rset.getString(i + 1);
                            if (dbData != null) {
                                String updatedDbString = dbData.replace("\\", "\\\\");
                                arr[i] = updatedDbString;                                    
                            } else {
                                arr[i] = "";
                            }
                        } else {
                            arr[i] = rset.getString(i + 1);
                        }
                    }
                }

                writer.writeNext(arr);
            }
//            logger.debug( "Finished writing export data to the csv file." );
//            logger.debug( recordNum + " records were written to the csv file." );
            
            // closing  connection 
            writer.close();
            stmt.close();
            fileWriter.close();
        
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            System.err.println("Unable to connect to database: " + e);
        } finally {
            if (sessionImpl != null) {
                sessionImpl.close();
            }
        }

    }
    
    public synchronized MultiKeyMap readCSVSaveToDatabse(File file, String businessUnit, Map<String, String> parentTables, MultiKeyMap childTables, Map<String, String> sequenceOnlyTables, MultiKeyMap oldNewDataMap, Boolean okToProcess) {
        SessionImpl sessionImpl = (SessionImpl) sessionFactory.openSession();
        
        try (Connection connection = sessionImpl.getJdbcConnectionAccess().obtainConnection()){
            connection.setAutoCommit(false);
            DatabaseMetaData databaseMetaData = connection.getMetaData();
            String schemaName = connection.getSchema();
            String catalogName = connection.getCatalog();
            String parentFieldName = "";
            String childsParentFieldName = "";
            String originalBusinessUnit = "";
            String modLinkTable = "";
            // Change from int to Double to get decimal
            Double oldParentFieldValue = 0.0;
            Double newParentFieldValue = 0.0;
            
            //Reading csv file
            CSVReader reader = new CSVReader(new FileReader(file)); // default separator is comma
            // read line by line
            String[] record = null;
            //Read table name from CSV file
            record = reader.readNext();
            String tableName = null;
            if(record.length > 0) {
                tableName = record[0];
            }
            String columnWithTrigger = "";
            //get list of primary key fields for the table
            ResultSet primaryKeys = databaseMetaData.getPrimaryKeys(catalogName, schemaName, tableName);
            int numPrimaryKeyFields = 0;
            while (primaryKeys.next()) {
                numPrimaryKeyFields++;
                columnWithTrigger = primaryKeys.getString("COLUMN_NAME");
            }
            //if there is 0 or more than 1 primary key field, there are no auto-incremented fields
            if (numPrimaryKeyFields != 1) {
                columnWithTrigger = "";
            }
//            logger.debug("columnWithTrigger = " + columnWithTrigger);
            
            parentFieldName = parentTables.get(tableName);
            
            //Read Column name form CSV file  
            record = reader.readNext();
            
            Statement stmt = connection.createStatement();

            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery("SELECT * FROM " + tableName + " WHERE BUSINESS_UNIT = ?");
            if (!sqlValidationResult.isValid()) {
                logger.error("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            PreparedStatement pstmt = connection.prepareStatement(sqlValidationResult.getSanitizedQuery());
            pstmt.setString(1, businessUnit);
            ResultSet rset = pstmt.executeQuery();
            int numRecords = 0;
            while (rset.next()) {
                numRecords++;
            }
            //We want to skip some table for now.  For G_DASHBOARD_VALUE_TO_DRILLDOWN, the linking tables do not have business unit,
            //so we are not currenlty pulling the linked data.  G_AGENT_STATUS_V is a view, so does not need to be udpated.
            //The G_UI tables do not need to be inserted for now.  When we do decide to add these, we need to figure out how to updateRelation
            //the ELEMENT_ID or we need to change the index on the G_UI_ELEMENTS table.
            //G_AGENTS does not need to be inserted.  We are not currently exporting enough data to recreate the agents.
            //We process G_SKILL_LEVEL_OVERRIDE after all the other tables which is why we are checking the okToProcess flag for that one.
            if ((numRecords > 0) || ("G_DASHBOARD_VALUE_TO_DRILLDOWN".equals(tableName)) || ("G_AGENT_STATUS_V".equals(tableName)) || 
                    ("G_UI_ELEMENTS".equals(tableName)) || ("G_UI_ELEMENTS_REVISIONS".equals(tableName)) || ("G_AGENTS".equals(tableName)) ||
                    (("G_SKILL_LEVEL_OVERRIDE".equals(tableName)) && !okToProcess)) {
                rset.close();
                stmt.close();
                connection.close();
                reader.close();
                return oldNewDataMap;                
            } 
            
            ResultSetMetaData rsmd = rset.getMetaData();
            int columnCount = rsmd.getColumnCount();

            String query = "";
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE) && (parentFieldName != null)){
                query = " BEGIN INSERT INTO " + tableName + " VALUES (";
            } else {
                query = "INSERT INTO " + tableName + " VALUES (";                
            }
            StringBuilder queryBuilder = new StringBuilder(query);
            for (int i = 0; i < columnCount; i++) {
                queryBuilder.append(" ?");
                if (i != columnCount - 1) {
                    queryBuilder.append(",");
                }
            }
            queryBuilder.append(")");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE) && (parentFieldName != null)){
                queryBuilder.append(" returning " + parentFieldName + " into :newParentFieldValue; END;");
            }

            // Validate the SQL query for security
            sqlValidationResult = SqlSecurityUtil.validateInsertQuery(queryBuilder.toString());
            if (!sqlValidationResult.isValid()) {
                logger.error("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }
            query = sqlValidationResult.getSanitizedQuery();
//            logger.debug("query = :" + query + ":");
            PreparedStatement Pstmt = connection.prepareStatement(query);
            CallableStatement oraclePstmt = null;
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE) && (parentFieldName != null)){
                oraclePstmt = connection.prepareCall(query);
                oraclePstmt.registerOutParameter(columnCount + 1, 2); // OracleTypes.NUMBER

            }
//            logger.debug("Query created Successfully");

            int rowCount = 0;
            int recordCount = 0;
            int[] updatedRowCount = null;
            int len = 0;
//            logger.debug(tableName + " Csv Import Started. columnCount = " + columnCount );
            //Read Record from CSV file
            while ((record = reader.readNext()) != null) {
//                logger.debug("Record Start");
                int j = 0;
                for (int i = 1; i <= columnCount; i++, j++) {
                    //read column type from metadata
                    String columnType = rsmd.getColumnTypeName(i);
                    //read the Column name and match with the primary key column of the table
                    String columnName = rsmd.getColumnName(i);
                    // Read the record 
                    String csvData = record[j];
//                    logger.debug(columnName + " = :" + csvData + ": ColumnType = " + columnType);
                    
                    if (("BUSINESS_UNIT".equals(columnName)) && (businessUnit != null)){
                        originalBusinessUnit = csvData;
                        csvData = businessUnit;
                    }
                    
                    if ((("CRIT_BUSINESS_UNIT".equals(columnName)) || ("DMSN_BUSINESS_UNIT".equals(columnName)) || 
                            ("ORIG_BUSINESS_UNIT".equals(columnName)) || ("ORIGINATING_BUSINESS_UNIT".equals(columnName))) &&
                            csvData.equals(originalBusinessUnit)) {
                        csvData = businessUnit;
                    }
                    
                    if (columnName.equals(parentFieldName)) {
                        // Change from int to Double to get decimal
                        Double currentValue = convertToDouble(csvData);
                        oldParentFieldValue = currentValue;
                    }
                    
                    if(columnWithTrigger.equals(columnName)){
                        int primaryKeyValue = 0;
                        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                            String sequenceName = sequenceOnlyTables.get(tableName);
                            if (sequenceName != null) {
                                Statement sequenceStmt = connection.createStatement();
                                ResultSet sequenceValue = sequenceStmt.executeQuery("SELECT " + sequenceName + ".NEXTVAL from dual");
                                if (sequenceValue.next()) {
                                    primaryKeyValue = sequenceValue.getInt(1);
                                } 
                                sequenceValue.close();
                                sequenceStmt.close();
                            }
                        }
                        if (oraclePstmt != null){
                            oraclePstmt.setInt(i, primaryKeyValue);
                        } else {
                            Pstmt.setInt(i, primaryKeyValue); 
                        }
                    } else {
                        switch (columnType) {
                            case "VARCHAR2": case "NVARCHAR": case "NVARCHAR2":
                                if (("G_SKILL_LEVEL_OVERRIDE".equals(tableName)) && ("MOD_LINK_FROM".equals(columnName))){
                                    modLinkTable = csvData;                                 
                                }
                                if (oraclePstmt != null){
                                    oraclePstmt.setString(i, csvData);
                                } else {
                                    Pstmt.setString(i, csvData);
                                }
                                break;
                            case "NUMBER": case "NUMERIC":
                                // Change from int to Double to get decimal
                                Double number=convertToDouble(csvData);
                                if(number==null){
                                    if (oraclePstmt != null){
                                        oraclePstmt.setObject(i,number);                                    
                                    } else {
                                        Pstmt.setObject(i,number);
                                    }
                                }else{
                                    if (("G_SKILL_LEVEL_OVERRIDE".equals(tableName))) {
                                        childsParentFieldName = modLinkTable;
                                    } else {
                                        childsParentFieldName = (String) childTables.get(tableName, columnName);
                                    }
                                    if (childsParentFieldName != null) {
                                        Double newChildValue = (Double) oldNewDataMap.get(childsParentFieldName, number);
                                        if (newChildValue != null) {
                                            number = newChildValue;
                                        }
                                    }
                                    if (oraclePstmt != null){
                                        oraclePstmt.setDouble(i, number);                                    
                                    } else {
                                        Pstmt.setDouble(i, number);
                                    }
                                }
                                //int result = Integer.parseInt(csvData);                            
                                break;
                            case "DATE": case "DATETIME":
                                if(("null".equals(csvData)) || (csvData.isEmpty())){
                                  // Date date =null; 
                                  if (oraclePstmt != null){
                                      oraclePstmt.setDate(i, null);                                  
                                  } else {
                                      Pstmt.setDate(i, null); 
                                  }
                                }
                                else{
                                    //String strDate=stringDate(csvData);
                                    Date date = convertDate(csvData);
                                    java.sql.Date dat=new java.sql.Date(date.getTime());
                                    if (oraclePstmt != null){
                                        oraclePstmt.setDate(i,dat);
                                    } else {
                                        Pstmt.setDate(i,dat);
                                    }
                                }
                                break;
                            case "CLOB":

                                Clob clobData = connection.createClob();
                                clobData.setString(1, csvData);
                                if (oraclePstmt != null){
                                    oraclePstmt.setClob(i, clobData);
                                } else {
                                    Pstmt.setClob(i, clobData);
                                }
                                break;
                            case "BLOB":
                                if(("null".equals(csvData)) || (csvData.isEmpty())){
                                    if (oraclePstmt != null){
                                        oraclePstmt.setObject(i, csvData);
                                    } else {
                                        Pstmt.setObject(i, csvData); 
                                    }
                                } else {
                                    Blob blobData = connection.createBlob();  
                                    String encodedBlob = csvData;
                                    Base32 encoder = new Base32();
                                    byte[] blobByteData = encoder.decode(encodedBlob);
                                    blobData.setBytes(1, blobByteData);
                                    if (oraclePstmt != null){
                                        oraclePstmt.setBlob(i, blobData);
                                    } else {
                                        Pstmt.setBlob(i, blobData);  
                                    }
                                }
                                break;
                            default:
                                logger.error("Unhandled columnType: " + columnType);
                                break;
                        }
                    }
                    
                }//end of for Loop 
                if (oraclePstmt != null){
                    oraclePstmt.execute();
                    newParentFieldValue = oraclePstmt.getDouble(columnCount + 1);  
                    oldNewDataMap.put(parentFieldName, oldParentFieldValue, newParentFieldValue);
                    recordCount++;
                } else {
                    // Add it to the batch
                    rowCount++;
                    Pstmt.addBatch();
                    if (rowCount % 100 == 0) {
                        updatedRowCount = Pstmt.executeBatch();
                        len = updatedRowCount.length;
                        recordCount = recordCount + len;
                        rowCount = 0;
                    }
                }
                //if (oraclePstmt == null){
                //    System.out.println("record added to the batch");
                //}
            }//end of while
            
            if (oraclePstmt == null){
                updatedRowCount = Pstmt.executeBatch();
                len = updatedRowCount.length;
                recordCount = recordCount + len;
            }
//            logger.debug( "Commiting database transactions" );
            connection.commit();
//            logger.debug(tableName + " Csv Imported Successfully" );
//            logger.debug(recordCount + " Row(s) Inserted" );
            
            rset.close();
            stmt.close();
            Pstmt.close();
            connection.close();
            reader.close();
            return oldNewDataMap;

        } catch (Throwable e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            e.printStackTrace();
            return oldNewDataMap;
        } finally {
            if (sessionImpl != null) {
                sessionImpl.close();
            }
        }
    }
    
    public static Date convertDate(String date) throws ParseException {
        Date dbDate = null;
        // Date dbDate=new SimpleDateFormat("MM/dd/yyyy").parse(date);
        // Date dbDate=new SimpleDateFormat("MM/dd/yyyy HH:mm").parse(date);
        SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss", Locale.ENGLISH);
        //SimpleDateFormat formatter = new SimpleDateFormat("MM/dd/yyyy HH:mm", new Locale("es", "ES"));
        //  dbDate=new SimpleDateFormat("yyyy-MM-dd H:mm:ss", new Locale("es", "ES")).parse(date);
        dbDate = formatter.parse(date);
//        DateFormat df = new SimpleDateFormat("yyyy-MM-dd", Locale.US); 
//        Date dbDate = new java.sql.Date(df.parse(date).getTime());

        return dbDate;
    }
    public static String stringDate(String date){
        String[] arr=date.split(" ");
        return arr[0];
    }
    public static Double convertToDouble(String value){
        Double number=0.0;
        if(value != null){
            if(value.isEmpty()){
               return null; 
            }
           number = Double.parseDouble(value);
          //  return number;            
        }
       return number;
    }
     public static String clobToString(Clob clobData) {
        StringBuilder sb = new StringBuilder();
        
        try {
            Reader reader = clobData.getCharacterStream();
            BufferedReader br = new BufferedReader(reader);

            String line;
            while (null != (line = br.readLine())) {
                sb.append(line);
            }
            br.close();
        } catch (SQLException e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            e.printStackTrace();
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            e.printStackTrace();
        }
        return sb.toString();
    }

    private static void close(ResultSet resultSet, SessionImpl session, Connection connection) {
        if (resultSet != null) {
            try {
                resultSet.close();
            } catch (SQLException e) {
                logger.error("Exception Occured : " + e.getMessage(), e);
                e.printStackTrace();
            } finally {
                if (session != null) {
                    try {
                        session.close();
                    } catch (Exception e) {
                        logger.error("Exception Occured : " + e.getMessage(), e);
                        e.printStackTrace();
                    } finally {
                        if (connection != null) {
                            try {
                                connection.close();
                            } catch (SQLException e) {
                                logger.error("Exception Occured : " + e.getMessage(), e);
                                e.printStackTrace();
                            }
                        }
                    }
                }
            }
        }
    }
}
