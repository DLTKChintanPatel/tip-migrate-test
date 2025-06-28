package com.tiptech.cleandbtool.repositories;

import com.tiptech.cleandbtool.controllers.LogDetailForPartNumberCleanup;
import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.utils.Log;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

public class CleanDbRepository {

    private DatabaseConnectionRepository databaseConnection;
    private ConnectionSettings connectionSettings;

    public CleanDbRepository() {
        databaseConnection = new DatabaseConnectionRepository();
        this.connectionSettings = databaseConnection.generateConnection();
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
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + memoTableName + " for Part Number: " + partNumber + " and Business Unit: " + businessUnit + " of Module: " + Settings.currentProcessedModule);
            Connection connection = databaseConnection.makeConnection(connectionSettings);
            String sqlQuery = "delete from :memoTableName \n" +
                            "   where mtsn in \n" +
                            "       (select :mtsnFieldName from :currentTableName \n" +
                            "           where business_unit = :businessUnit and :moduleSnFieldName in \n" +
                            "               (select :moduleSnFieldName from :processTableName \n" +
                            "                   where business_unit = :businessUnit and :partNumberFieldName = :partNumber)) \n" +
                            "       and business_unit = :businessUnit \n";
            sqlQuery = sqlQuery.replaceAll(":memoTableName", memoTableName);
            sqlQuery = sqlQuery.replaceAll(":mtsnFieldName", mtsnFieldName);
            sqlQuery = sqlQuery.replaceAll(":currentTableName", currentTableName);
            sqlQuery = sqlQuery.replaceAll(":moduleSnFieldName", moduleSnFieldName);
            sqlQuery = sqlQuery.replaceAll(":processTableName", processTableName);
            sqlQuery = sqlQuery.replaceAll(":partNumberFieldName", partNumberFieldName);
            sqlQuery = sqlQuery.replaceAll(":partNumber", "\'" + partNumber + "\'");
            sqlQuery = sqlQuery.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
            LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery);

        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + memoTableName + " Completed.");
            connection.close();
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            LogDetailForPartNumberCleanup.appendLog(e.getMessage(), e);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + memoTableName + " Failed.");
            connection.close();
            return false;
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
     *
     * Return Value: The method returns true on successful completion. Any errors cause false to be returned.
     *
     */
    public boolean deleteTableData(String currentTableName, String moduleSnFieldName, String processTableName, String partNumberFieldName, String partNumber, String businessUnit) throws Exception {
        LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " for Part Number: " + partNumber + " and Business Unit: " + businessUnit + " of Module: " + Settings.currentProcessedModule);
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "delete from :currentTableName \n" +
                "   where :moduleSnFieldName in \n" +
                "       (select :moduleSnFieldName from :processTableName \n" +
                "            where business_unit = :businessUnit and :partNumberFieldName = :partNumber) \n" +
                "       and business_unit = :businessUnit \n";
        sqlQuery = sqlQuery.replaceAll(":currentTableName", currentTableName);
        sqlQuery = sqlQuery.replaceAll(":moduleSnFieldName", moduleSnFieldName);
        sqlQuery = sqlQuery.replaceAll(":processTableName", processTableName);
        sqlQuery = sqlQuery.replaceAll(":partNumberFieldName", partNumberFieldName);
        sqlQuery = sqlQuery.replaceAll(":partNumber", "\'" + partNumber + "\'");
        sqlQuery = sqlQuery.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery);
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " Completed.");
            connection.close();
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            LogDetailForPartNumberCleanup.appendLog(e.getMessage(), e);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " Failed.");
            connection.close();
            return false;
        }
    }

    /*
     * Parameters:
     *   processTableName - This is the main process table for each module.
     *   partNumberFieldName - This is the field name used for the part number.
     *   partNumber	- This is the part number read in from the part number file.
     *   businessUnit - This is the business unit that is currently being processed.
     *
     *Return Value: The method returns true on successful completion. Any errors cause false to be returned.
     *
     */
    public boolean deleteTableDataByPart(String processTableName, String partNumberFieldName, String partNumber, String businessUnit) throws Exception {
        LogDetailForPartNumberCleanup.appendLog("Processing Table: " + processTableName + " for Part Number: " + partNumber + " and Business Unit: " + businessUnit + " of Module: " + Settings.currentProcessedModule);
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "delete from :processTableName \n" +
                "  where business_unit = :businessUnit and :partNumberFieldName = :partNumber \n";
        sqlQuery = sqlQuery.replaceAll(":processTableName", processTableName);
        sqlQuery = sqlQuery.replaceAll(":partNumberFieldName", partNumberFieldName);
        sqlQuery = sqlQuery.replaceAll(":partNumber", "\'" + partNumber + "\'");
        sqlQuery = sqlQuery.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery);
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + processTableName + " Completed.");
            connection.close();
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            LogDetailForPartNumberCleanup.appendLog(e.getMessage(), e);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + processTableName + " Failed.");
            connection.close();
            return false;
        }
    }

    /*
     * Parameters:
     *   attachmentTableName - The name of the attachment table that contains the data to be deleted.
     *   attachmentGroupTableName - The name of the attachment group table that contains the data to be deleted.
     *   currentTableName - The name of the table that is currently being processed.
     *   attachmentGroupFieldName - The name of the Attachment Group field that is currently being processed.
     *   moduleSnFieldName - This is the module based sequence number field.
     *   processTableName - This is the main process table for each module.
     *   partNumberFieldName - This is the field name used for the part number.
     *   partNumber	- This is the part number read in from the part number file.
     *   businessUnit - This is the business unit that is currently being processed.
     *
     * Return Value: The method returns true on successful completion. Any errors cause false to be returned.
     *
     */
    public Boolean deleteAttachCrit(String attachmentTableName, String attachmentGroupTableName, String currentTableName, String attachmentGroupFieldName, String moduleSnFieldName, String processTableName, String partNumberFieldName, String partNumber, String businessUnit) throws Exception {
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "delete from :attachmentTableName \n" +
                "    where at_sn in \n" +
                "       (select at_sn from :attachmentGroupTableName \n" +
                "           where attachment_grp in \n" +
                "               (select :attachmentGroupFieldName from :currentTableName \n" +
                "                   where business_unit = :businessUnit and :moduleSnFieldName in \n" +
                "                       (select :moduleSnFieldName from :processTableName \n" +
                "                           where business_unit = :businessUnit and :partNumberFieldName = :partNumber)) \n" +
                "               and business_unit = :businessUnit) \n" +
                "       and business_unit = :businessUnit \n";
        sqlQuery = sqlQuery.replaceAll(":attachmentTableName", attachmentTableName);
        sqlQuery = sqlQuery.replaceAll(":attachmentGroupTableName", attachmentGroupTableName);
        sqlQuery = sqlQuery.replaceAll(":attachmentGroupFieldName", attachmentGroupFieldName);
        sqlQuery = sqlQuery.replaceAll(":currentTableName", currentTableName);
        sqlQuery = sqlQuery.replaceAll(":moduleSnFieldName", moduleSnFieldName);
        sqlQuery = sqlQuery.replaceAll(":processTableName", processTableName);
        sqlQuery = sqlQuery.replaceAll(":partNumberFieldName", partNumberFieldName);
        sqlQuery = sqlQuery.replaceAll(":partNumber", "\'" + partNumber + "\'");
        sqlQuery = sqlQuery.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery);

        LogDetailForPartNumberCleanup.appendLog("Processing Table: " + attachmentGroupTableName + " for Part Number: " + partNumber + " and Business Unit: " + businessUnit + " of Module: " + Settings.currentProcessedModule);
        String sqlQuery2 = "delete from :attachmentGroupTableName \n" +
                "    where attachment_grp in \n" +
                "       (select :attachmentGroupFieldName from :currentTableName \n" +
                "           where business_unit = :businessUnit and :moduleSnFieldName in \n" +
                "               (select :moduleSnFieldName from :processTableName \n" +
                "                    where business_unit = :businessUnit and :partNumberFieldName = :partNumber)) \n" +
                "       and business_unit = :businessUnit \n";
        sqlQuery2 = sqlQuery2.replaceAll(":attachmentGroupTableName", attachmentGroupTableName);
        sqlQuery2 = sqlQuery2.replaceAll(":attachmentGroupFieldName", attachmentGroupFieldName);
        sqlQuery2 = sqlQuery2.replaceAll(":currentTableName", currentTableName);
        sqlQuery2 = sqlQuery2.replaceAll(":moduleSnFieldName", moduleSnFieldName);
        sqlQuery2 = sqlQuery2.replaceAll(":processTableName", processTableName);
        sqlQuery2 = sqlQuery2.replaceAll(":partNumberFieldName", partNumberFieldName);
        sqlQuery2 = sqlQuery2.replaceAll(":partNumber", "\'" + partNumber + "\'");
        sqlQuery2 = sqlQuery2.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery2);
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            statement.execute(sqlQuery2);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + attachmentGroupTableName + " Completed.");
            connection.close();
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            LogDetailForPartNumberCleanup.appendLog(e.getMessage(), e);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + attachmentGroupTableName + " Failed.");
            connection.close();
            return false;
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
        LogDetailForPartNumberCleanup.appendLog("Checking Table: " + currentTableName + " of Module: " + Settings.currentProcessedModule);
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "select 1 from :currentTableName where 1 = 2\n";
        sqlQuery = sqlQuery.replaceAll(":currentTableName", currentTableName);
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery);
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            LogDetailForPartNumberCleanup.appendLog("Checking Table: " + currentTableName + " Completed.");
            connection.close();
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            LogDetailForPartNumberCleanup.appendLog(e.getMessage(), e);
            LogDetailForPartNumberCleanup.appendLog("Checking Table: " + currentTableName + " Failed.");
            connection.close();
            return false;
        }
    }

    /*
     * Parameters:
     *   processTableName - This is the main process table for each module.
     *   processTablePkFieldName - This is the field name used for the main process table pk.
     *   currentTableName - The name of the table that is currently being processed.
     *   currentTablePkFieldName - This is the field name used for the current table field for main process table pk.
     *
     *Return Value: The method returns true on successful completion. Any errors cause false to be returned.
     *
     */
    public boolean deleteTableDataByPk(String processTableName, String processTablePkFieldName, String currentTableName, String currentTablePkFieldName) throws Exception {
        LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " of Module: " + Settings.currentProcessedModule);
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "delete from :currentTableName \n" +
                "   where :currentTablePkFieldName not in (select :processTablePkFieldName from :processTableName) \n";
        sqlQuery = sqlQuery.replaceAll(":currentTableName", currentTableName);
        sqlQuery = sqlQuery.replaceAll(":processTableName", processTableName);
        sqlQuery = sqlQuery.replaceAll(":processTablePkFieldName", processTablePkFieldName);
        sqlQuery = sqlQuery.replaceAll(":currentTablePkFieldName", currentTablePkFieldName);
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery);
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " Completed.");
            connection.close();
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            LogDetailForPartNumberCleanup.appendLog(e.getMessage(), e);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " Failed.");
            connection.close();
            return false;
        }
    }

    /*
     * Parameters:
     *   processTableName - This is the main process table for each module.
     *   processTablePkFieldName - This is the field name used for the main process table pk.
     *   currentTableName - The name of the table that is currently being processed.
     *   businessUnit - This is the business unit that is currently being processed.
     *   currentTablePkFieldName - This is the field name used for the current table field for main process table pk.
     *
     *Return Value: The method returns true on successful completion. Any errors cause false to be returned.
     *
     */
    public boolean deleteTableDataByPkAndBU(String processTableName, String processTablePkFieldName, String currentTableName, String currentTablePkFieldName, String businessUnit) throws Exception {
        LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " of Module: " + Settings.currentProcessedModule);
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "delete from :currentTableName \n" +
                "   where :currentTablePkFieldName not in \n" +
                "       (select :processTablePkFieldName from :processTableName \n" +
                "           where business_unit = :businessUnit) \n" +
                "       and business_unit = :businessUnit \n";
        sqlQuery = sqlQuery.replaceAll(":currentTableName", currentTableName);
        sqlQuery = sqlQuery.replaceAll(":processTableName", processTableName);
        sqlQuery = sqlQuery.replaceAll(":processTablePkFieldName", processTablePkFieldName);
        sqlQuery = sqlQuery.replaceAll(":currentTablePkFieldName", currentTablePkFieldName);
        sqlQuery = sqlQuery.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery);
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " Completed.");
            connection.close();
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            LogDetailForPartNumberCleanup.appendLog(e.getMessage(), e);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " Failed.");
            connection.close();
            return false;
        }
    }

    /*
     * Parameters:
     *   processTableName - This is the main process table for each module.
     *   processTablePkFieldName - This is the field name used for the main process table pk.
     *   modLinkFromFieldValue - The modLinkFrom value for the module being processed.
     *   businessUnit - This is the business unit that is currently being processed.
     *
     *Return Value: The method returns true on successful completion. Any errors cause false to be returned.
     *
     */
    public boolean deleteFromGSkillOverride(String processTableName, String processTablePkFieldName, String modLinkFromFieldValue, String businessUnit) throws Exception {
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "Delete From G_MEMO_TEXT \n" +
                "   Where mtsn in \n" +
                "       (select override_mtsn from g_skill_level_override \n" +
                "           where mod_link_from = :modLinkFromFieldValue and business_unit = :businessUnit and MOD_LINK_PK NOT IN \n" +
                "               (Select :processTablePkFieldName From :processTableName Where BUSINESS_UNIT = :businessUnit))\n" +
                "       and business_unit = :businessUnit \n";
        sqlQuery = sqlQuery.replaceAll(":processTableName", processTableName);
        sqlQuery = sqlQuery.replaceAll(":processTablePkFieldName", processTablePkFieldName);
        sqlQuery = sqlQuery.replaceAll(":modLinkFromFieldValue", "\'" + modLinkFromFieldValue + "\'");
        sqlQuery = sqlQuery.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery);

        String sqlQuery1 = "delete from g_crit_attach \n" +
                "   where at_sn in \n" +
                "       (select at_sn from g_grp_to_attach \n" +
                "           where attachment_grp in \n" +
                "               (select override_attachment_grp from g_skill_level_override \n" +
                "                   where mod_link_from = :modLinkFromFieldValue and business_unit = :businessUnit and MOD_LINK_PK NOT IN\n" +
                "                       (Select :processTablePkFieldName From :processTableName Where BUSINESS_UNIT = :businessUnit)) \n" +
                "            and business_unit = :businessUnit) \n" +
                "       and business_unit = :businessUnit \n";
        sqlQuery1 = sqlQuery1.replaceAll(":processTableName", processTableName);
        sqlQuery1 = sqlQuery1.replaceAll(":processTablePkFieldName", processTablePkFieldName);
        sqlQuery1 = sqlQuery1.replaceAll(":modLinkFromFieldValue", "\'" + modLinkFromFieldValue + "\'");
        sqlQuery1 = sqlQuery1.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery1);

        String sqlQuery2 = "delete from g_grp_to_attach \n" +
                "   where attachment_grp in \n" +
                "       (select override_attachment_grp from g_skill_level_override \n" +
                "           where mod_link_from = :modLinkFromFieldValue and business_unit = :businessUnit and MOD_LINK_PK NOT IN \n" +
                "               (Select :processTablePkFieldName From :processTableName Where BUSINESS_UNIT = :businessUnit)) \n" +
                "       and business_unit = :businessUnit \n";
        sqlQuery2 = sqlQuery2.replaceAll(":processTableName", processTableName);
        sqlQuery2 = sqlQuery2.replaceAll(":processTablePkFieldName", processTablePkFieldName);
        sqlQuery2 = sqlQuery2.replaceAll(":modLinkFromFieldValue", "\'" + modLinkFromFieldValue + "\'");
        sqlQuery2 = sqlQuery2.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery2);

        LogDetailForPartNumberCleanup.appendLog("Processing Table: g_skill_level_override for Module: " + Settings.currentProcessedModule);
        String sqlQuery3 = "delete from g_skill_level_override \n" +
                "    where mod_link_from = :modLinkFromFieldValue and business_unit = :businessUnit and MOD_LINK_PK NOT IN \n" +
                "       (Select :processTablePkFieldName From :processTableName Where BUSINESS_UNIT = :businessUnit) \n";
        sqlQuery3 = sqlQuery3.replaceAll(":processTableName", processTableName);
        sqlQuery3 = sqlQuery3.replaceAll(":processTablePkFieldName", processTablePkFieldName);
        sqlQuery3 = sqlQuery3.replaceAll(":modLinkFromFieldValue", "\'" + modLinkFromFieldValue + "\'");
        sqlQuery3 = sqlQuery3.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery3);
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            statement.execute(sqlQuery1);
            statement.execute(sqlQuery2);
            statement.execute(sqlQuery3);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: g_skill_level_override Completed.");
            connection.close();
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            LogDetailForPartNumberCleanup.appendLog(e.getMessage(), e);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: g_skill_level_override Failed.");
            connection.close();
            return false;
        }
    }

    /*
     * Parameters:
     *   processTableName - This is the main process table for each module.
     *   processTablePkFieldName - This is the field name used for the main process table pk.
     *   processTablePartNumberField - This is the field name used for part number process.
     *   currentTableName - The name of the table that is currently being processed.
     *   currentTablePkFieldName - This is the field name used for the current table pk.
     *   moduleName - This is the module name used for process.
     *   currentTablePkFieldName - This is the field name used for the current table field for main process table pk.
     *   partNumber - This is the part number read in from the part number file.
     *   businessUnit - This is the business unit that is currently being processed.
     *
     *Return Value: The method returns true on successful completion. Any errors cause false to be returned.
     *
     */
    public boolean deleteTableDataByPkModuleAndBU(String processTableName, String processTablePkFieldName,
        String processTablePartNumberField, String currentTableName, String currentTablePkFieldName,
        String currentModuleFieldName, String moduleName,  String partNumber, String businessUnit) throws Exception {

        LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " of Module: " + Settings.currentProcessedModule);
        Connection connection = databaseConnection.makeConnection(connectionSettings);

        String sqlQuery = "delete from :currentTableName \n" +
                "   where :currentModuleFieldName= :moduleName \n" +
                "   and business_unit = :businessUnit \n" +
                "   and :currentTablePkFieldName in \n" +
                "   (select :processTablePkFieldName from :processTableName \n" +
                "        where business_unit = :businessUnit \n" +
                "   and :processTablePartNumberField = :partNumber)\n";
        sqlQuery = sqlQuery.replaceAll(":currentTableName", currentTableName);
        sqlQuery = sqlQuery.replaceAll(":currentModuleFieldName", currentModuleFieldName);
        sqlQuery = sqlQuery.replaceAll(":moduleName", "\'"+ moduleName + "\'");
        sqlQuery = sqlQuery.replaceAll(":currentTablePkFieldName", currentTablePkFieldName);
        sqlQuery = sqlQuery.replaceAll(":processTablePkFieldName", processTablePkFieldName);
        sqlQuery = sqlQuery.replaceAll(":processTableName", processTableName);
        sqlQuery = sqlQuery.replaceAll(":processTablePartNumberField", processTablePartNumberField);
        sqlQuery = sqlQuery.replaceAll(":partNumber", "\'" + partNumber + "\'");
        sqlQuery = sqlQuery.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForPartNumberCleanup.appendSqlLog(sqlQuery);
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " Completed.");
            connection.close();
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            LogDetailForPartNumberCleanup.appendLog(e.getMessage(), e);
            LogDetailForPartNumberCleanup.appendLog("Processing Table: " + currentTableName + " Failed.");
            connection.close();
            return false;
        }
    }
}
