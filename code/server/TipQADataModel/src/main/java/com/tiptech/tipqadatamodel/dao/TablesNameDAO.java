// LINT_TAG 3055E9610480E169B414DBAD0A8C6C9AB2DF03D6FE7F2BE12DA96050304F9FA
package com.tiptech.tipqadatamodel.dao;

import com.opencsv.CSVReader;
import com.opencsv.CSVWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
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
import org.hibernate.SessionFactory;

import org.hibernate.internal.SessionImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "TablesNameDAO")
@Transactional
public class TablesNameDAO {

    @Autowired
    private SessionFactory sessionFactory;
    //@Autowired
    //private TablesNameDAO tablesNameDAO;

    public List<String> getAllTablesName() {

        List<String> list = new ArrayList<String>();
        String tableName = null;
        SessionImpl sessionImpl = (SessionImpl) sessionFactory.openSession();
        try {

            Connection connection = sessionImpl.connection();
            DatabaseMetaData databaseMetaData = connection.getMetaData();
            ResultSet result=null;
//            Context ctx = new InitialContext(); 
//            BasicDataSource ds = (BasicDataSource) ctx.lookup("java:comp/env/jdbc/tipqa");
//             String schemaName = ds.getUsername();
            ResultSet resultSet = databaseMetaData.getTables(null,"DEV_710", null, new String[]{"TABLE"});
            while (resultSet.next()) {
                tableName = resultSet.getString("TABLE_NAME");
                //System.out.println(tableName);
                result = databaseMetaData.getColumns(null, null, tableName, "BUSINESS_UNIT");
                while (result.next()) {
                    // String columnName = result.getString(4);
                    if (!list.contains(tableName)) {
                        //list.add(result.getString("TABLE_NAME"));
                        list.add(tableName);
                       // System.out.println("Table Contains Businessunit: "+result.getString("TABLE_NAME"));
                    }
                        break;
                }
                result.close();
            }

            TablesNameDAO.close(resultSet, sessionImpl, connection);

        } catch (Exception e) {
            e.printStackTrace();
        }
        return list;

    }

    public void generateCsvFile(String tableName, String businessUnit) {
        SessionImpl sessionImpl = (SessionImpl) sessionFactory.openSession();

        List<String[]> list = new ArrayList<>();
        try {
            Connection conn = sessionImpl.connection();
            conn.setAutoCommit(false);
            Statement stmt = conn.createStatement();
            ResultSet rset = stmt.executeQuery("SELECT * FROM " + tableName + " WHERE BUSINESS_UNIT ='" + businessUnit + "' ");
            //ResultSet rset = stmt.executeQuery("select * from GT_COMM_TO_CRIT where BUSINESS_UNIT='DEM'");
            ResultSetMetaData rsmd = rset.getMetaData();
            rset.next();
            //Create File directory path
            File dir = new File("D:\\pankaj\\Personal");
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
            // System.out.println("No of columns in the table:"+ rsmd.getColumnCount());
            for (int i = 1; i <= rsmd.getColumnCount(); i++) {
                System.out.print(rsmd.getColumnName(i) + " ");

                fileWriter.append(rsmd.getColumnName(i));
                fileWriter.append(",");
                fileWriter.flush();

            }

            //  arr=new String[rsmd.getColumnCount()];
            //  size = rset.getRow();
            //   System.out.println(size);
            System.out.println();//to change the line
            fileWriter.append(System.getProperty("line.separator"));
            while (rset.next()) {

                String[] arr = new String[rsmd.getColumnCount()];
                for (int i = 0; i < rsmd.getColumnCount(); i++) {
                    arr[i] = rset.getString(i + 1);
                }

                list.add(arr);
                System.out.println(rset.getString(1) + " " + rset.getString(2)
                        + " " + rset.getString(3) + " " + rset.getString(4) + " " + rset.getString(5));
            }
            // create CSVWriter object filewriter object as parameter 
            CSVWriter writer = new CSVWriter(fileWriter);
            writer.writeAll(list);

            // closing  connection 
            writer.close();
            stmt.close();
            fileWriter.close();

        } catch (Exception e) {
            System.err.println("Unable to connect to database: " + e);

        }

    }
    
    public void readCSVSaveToDatabse(String fileName) {
        
        try {
             SessionImpl sessionImpl = (SessionImpl) sessionFactory.openSession();
            Connection connection = sessionImpl.connection();
            //Reading csv file
            File file = new File("D:\\pankaj\\Personal\\"+fileName+".csv");
         //   File file = new File("D:\\pankaj\\Personal\\GT_COMM_CRIT.csv");
            //Reading file at once
            //CSVReader reader = new CSVReader
            // File file = new File(fileName);
            CSVReader reader = new CSVReader(new FileReader(file), ',');
            // read line by line
            String[] record = null;
            //Read table name from CSV file
            record = reader.readNext();
            String tableName = null;
            for (String table : record) {
                tableName = table;
                break;
            }
            //Read Column name form CSV file  
            record = reader.readNext();
            
            DatabaseMetaData databaseMetaData = connection.getMetaData();
            // ResultSet result = databaseMetaData.getColumns(null, null, tableName,null);
            Statement stmt = connection.createStatement();
            ResultSet rset = stmt.executeQuery("SELECT * FROM " + tableName);
            // ResultSet rset = stmt.executeQuery("select * from GT_COMM_TO_CRIT where BUSINESS_UNIT='DEM'");
            ResultSetMetaData rsmd = rset.getMetaData();
            int columnCount = rsmd.getColumnCount();
////            while(rset.next()){
////                System.out.println(rsmd.getColumnName(columnCount));
////                System.out.println(rsmd.getColumnTypeName(columnCount));//                
////            }            
//             for (int i = 1; i <= rsmd.getColumnCount(); i++) {
//                 String s=rsmd.getColumnName(i);
//               // System.out.print(rsmd.getColumnName(i) + " ");
//                System.out.print(s);
//                System.out.println(rsmd.getColumnType(i));
//                System.out.println(rsmd.getColumnTypeName(i));
//                
//            }            
//                        //  ResultSetMetaData rsmd=result.getMetaData();                      
//                           
//         // int length=columnCount;  
            String query = "INSERT INTO " + tableName + " VALUES (";
            StringBuilder queryBuilder = new StringBuilder(query);
            for (int i = 0; i < columnCount; i++) {
                queryBuilder.append(" ?");
                if (i != columnCount - 1) {
                    queryBuilder.append(",");
                }
            }
            queryBuilder.append(")");
            query = queryBuilder.toString();
            //  String query="insert into GT_COMM_TO_CRIT values(?,?,?,?,?)";
            PreparedStatement Pstmt = connection.prepareStatement(query);
            System.out.println("Query created Successfully");

            int j = 0;
            //Read Record from CSV file
            // record= reader.readNext();
            while ((record = reader.readNext()) != null) {

                for (int i = 1; i <= columnCount; i++) {
                    //read column type from metadata
                    String columnType = rsmd.getColumnTypeName(i);
                    // Read the record 
                    String csvData = record[j];

                    switch (columnType) {
                        case "VARCHAR2":
                            Pstmt.setString(i, csvData);
                            break;
                        case "NUMBER":
                            Integer number=convertToInt(csvData);
                            if(number==null){
                                Pstmt.setObject(i,number);
                            }else{
                                Pstmt.setInt(i, number);
                            }
                            //int result = Integer.parseInt(csvData);                            
                            break;
                        case "DATE":
                            if("null".equals(csvData)){
                              // Date date =null; 
                               Pstmt.setDate(i, null); 
                            }
                            else{
                                String strDate=stringDate(csvData);
                            Date date = convertDate(strDate);
                            java.sql.Date dat=new java.sql.Date(date.getTime());
                            Pstmt.setDate(i,dat);
                            }
                            break;
                    }
                    if (j < columnCount - 1) {
                        j++;
                    }
                }//end of for Loop 
                // Add it to the batch
                Pstmt.addBatch();
                j=0;
                System.out.println("record added to the batch");
            }//end of while

            System.out.println("Before executing the batch");
            int[] updatedRowCount = Pstmt.executeBatch();
            int len = updatedRowCount.length;
            System.out.println("Batch executed successfully ");
            System.out.println(len + " Row Updated");
            System.out.println("Csv Imported Successfully");
            
            rset.close();
            stmt.close();
            Pstmt.close();
            connection.close();
            reader.close();

        } catch (Throwable e) {
            e.printStackTrace();
        }
    }
    
    public static Date convertDate(String date) throws ParseException{
       Date dbDate=new SimpleDateFormat("MM/dd/yyyy").parse(date);
     // Date dbDate=new SimpleDateFormat("MM/dd/yyyy HH:mm").parse(date);
        
        return dbDate;
    }
    public static String stringDate(String date){
        String[] arr=date.split(" ");
        return arr[0];
    }
    public static Integer convertToInt(String value){
        int number=0;
        if(value != null){
            if(value.isEmpty()){
               return null; 
            }
           number = Integer.parseInt(value);
          //  return number;            
        }
       return number;
    }
    

    private static void close(ResultSet resultSet, SessionImpl session, Connection connection) {
        if (resultSet != null) {
            try {
                resultSet.close();
            } catch (SQLException e) {
                e.printStackTrace();
            } finally {
                if (session != null) {
                    try {
                        session.close();
                    } catch (Exception e) {
                        e.printStackTrace();
                    } finally {
                        if (connection != null) {
                            try {
                                connection.close();
                            } catch (SQLException e) {
                                e.printStackTrace();
                            }
                        }
                    }
                }
            }
        }
    }
}
