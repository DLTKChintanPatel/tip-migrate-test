package com.tiptech.cleandbtool.repositories;

import com.tiptech.cleandbtool.controllers.MainWindowController;
import com.tiptech.cleandbtool.dto.ConnectionSettings;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

public class CleanDbRepository {

    private DatabaseConnectionRepository databaseConnection;
    private MainWindowController mainWindowController;
    private ConnectionSettings connectionSettings;

    public CleanDbRepository(MainWindowController mainWindowController) {
        this.mainWindowController = mainWindowController;
        databaseConnection = new DatabaseConnectionRepository();
        ConnectionSettings connectionSettings = databaseConnection.generateConnection();
    }


    /*
     * Parameters:
     *   memoTableName - The name of the memo table that contains the data to be deleted.
     *   currentTableName - The name of the table that is currently being processed.
     *   mstnFieldName - The name of the MTSN field that is currently being processed.
     *   moduleSnFieldName - This is the module based sequence number field.
     *   processTableName - This is the main process table for each module.
     *   partNumberFieldName - This is the field name used for the part number.
     *   partNumber	- This is the part number read in from the part number file.
     *   businessUnit - This is the business unit that is currently being processed.
     *
     * Return Value: The method returns true on successful completion. Any errors cause false to be returned.
     *
     */
    public Boolean deleteMemoText(String memoTableName, String currentTableName, String mtsnFieldName, String moduleSnFieldName, String processTableName, String partNumberFieldName, String partNumber, String businessUnit) throws Exception {
            Connection connection = databaseConnection.makeConnection(connectionSettings);
            String sqlQuery = "delete from :memoTableName \n" +
                            "   where mtsn in \n" +
                            "       (select :mtsnFieldName from :currentTableName \n" +
                            "           where business_unit = :businessUnit and :moduleSnFieldName in \n" +
                            "               (select :moduleSnFieldName from :processTableName \n" +
                            "                   where business_unit = :businessUnit and :partNumberFieldName = :partNumber)) \n" +
                            "       and business_unit = :businessUnit";
            sqlQuery = sqlQuery.replaceAll(":memoTableName", memoTableName);
            sqlQuery = sqlQuery.replaceAll(":mtsnFieldName", mtsnFieldName);
            sqlQuery = sqlQuery.replaceAll(":currentTableName", currentTableName);
            sqlQuery = sqlQuery.replaceAll(":moduleSnFieldName", moduleSnFieldName);
            sqlQuery = sqlQuery.replaceAll(":processTableName", processTableName);
            sqlQuery = sqlQuery.replaceAll(":partNumberFieldName", partNumberFieldName);
            sqlQuery = sqlQuery.replaceAll(":partNumber", partNumber);
            sqlQuery = sqlQuery.replaceAll(":businessUnit", businessUnit);

        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            mainWindowController.updateLog(e.getMessage());
            return false;
        } finally {
            connection.close();
        }
    }

    /*
     * Parameters:
     *   currentTableName - The name of the table that is currently being processed.
     *   moduleSnFieldName - This is the module based sequence number field.
     *   processTableName - This is the main process table for each module.
     *   partNumberFieldName - This is the field name used for the part number.
     *   partNumber	- This is the part number read in from the part number file.
     *   businessUnit - This is the business unit that is currently being processed.
     */
    public boolean deleteTableData(String currentTableName, String moduleSnFieldName, String processTableName, String partNumberFieldName, String partNumber, String businessUnit) throws Exception {
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "delete from :currentTableName \n" +
                "   where :moduleSnFieldName in \n" +
                "       (select :moduleSnFieldName from :processTableName \n" +
                "            where business_unit = :businessUnit and :partNumberFieldName = :partNumber) \n" +
                "       and business_unit = :businessUnit";
        sqlQuery = sqlQuery.replaceAll(":currentTableName", currentTableName);
        sqlQuery = sqlQuery.replaceAll(":moduleSnFieldName", moduleSnFieldName);
        sqlQuery = sqlQuery.replaceAll(":processTableName", processTableName);
        sqlQuery = sqlQuery.replaceAll(":partNumberFieldName", partNumberFieldName);
        sqlQuery = sqlQuery.replaceAll(":partNumber", partNumber);
        sqlQuery = sqlQuery.replaceAll(":businessUnit", businessUnit);

        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            mainWindowController.updateLog(e.getMessage());
            return false;
        } finally {
            connection.close();
        }
    }

    /*
     * Parameters:
     *   currentTableName - The name of the table that is currently being processed.
     *
     * Return Value: The method returns true on successful completion. Any errors cause false to be returned.
     *
     */
    public Boolean tableExists(String currentTableName) throws Exception {
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "select 1 from :currentTableName where 1 = 2\n";
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            mainWindowController.updateLog(e.getMessage());
            return false;
        } finally {
            connection.close();
        }
    }
}
