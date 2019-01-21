package com.tiptech.tipqadatamodel.dao;


import com.opencsv.CSVWriter;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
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
    @Autowired
    private TablesNameDAO tablesNameDAO;

    public List<String> getAllTablesName() {

        List<String> list = new ArrayList<String>();
        String tableName = null;
        SessionImpl sessionImpl = (SessionImpl) sessionFactory.openSession();
        try {
            //final SessionFactoryImplementor sessionFactoryImplementor = (SessionFactoryImplementor) sessionFactory;
            //  Dialect dialect = sessionFactoryImplementor.getDialect();
            //String catalog = sessionFactoryImplementor.getSettings().getConnectionProvider() 
            //.getConnectionProvider().getConnection().getCatalog();

            Connection connection = sessionImpl.connection();
            DatabaseMetaData databaseMetaData = connection.getMetaData();
            ResultSet resultSet = databaseMetaData.getTables("ORA12C", null, "GT_COMM_TO_CRIT", new String[]{"TABLE"});
            while (resultSet.next()) {
                tableName = resultSet.getString(3);
                // list.add(tableName);
                System.out.println(tableName);
                break;
            }
            ResultSet result = databaseMetaData.getColumns(null, null, tableName, "BUSINESS_UNIT");
            while (result.next()) {
                String columnName = result.getString(4);
                if (columnName.equals("BUSINESS_UNIT")) {
                    list.add(tableName);
                } else {
                }
                System.out.println(columnName);
                tablesNameDAO.writeCSVExample(sessionImpl, tableName);
                break;
            }

            TablesNameDAO.close(resultSet, sessionImpl, connection);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return list;

    }

    private void writeCSVExample(Session session, String tableName) throws IOException {

        // first create file object for file placed at location 
        // specified by filepath 
        String filePath = "D:\\pankaj\\Personal\\DEMRecords.csv";
        //
        String sql = "SELECT * FROM " + tableName + " WHERE BUSINESS_UNIT='DEM'";
        SQLQuery query = session.createSQLQuery(sql);
        // Create List to storage the records
        List list = query.list();

        // System.out.println(list.get(0));
        // System.out.println(list.get(1));
        File file = new File(filePath);
        try {
            // create FileWriter object with file as parameter 
            FileWriter fileWriter = new FileWriter(file);

            
            // create CSVWriter object filewriter object as parameter 
            CSVWriter writer = new CSVWriter(fileWriter);
            writer.writeAll(list);

            // closing writer connection 
            writer.close();
            
        } catch (IOException e) {
            // TODO Auto-generated catch block 
            e.printStackTrace();
        }

    }

    private static void close(ResultSet rs, SessionImpl session, Connection con) {
        if (rs != null) {
            try {
                rs.close();
            } catch (SQLException e) {
                e.printStackTrace();
            } finally {
                if (session != null) {
                    try {
                        session.close();
                    } catch (Exception e) {
                        e.printStackTrace();
                    } finally {
                        if (con != null) {
                            try {
                                con.close();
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
