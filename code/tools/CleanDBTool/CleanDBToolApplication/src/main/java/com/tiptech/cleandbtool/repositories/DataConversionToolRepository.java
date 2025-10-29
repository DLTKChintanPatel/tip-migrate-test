// LINT_TAG C1CFD66E3B715C772E8294BB9E2CD4C91EA038C497221C214874BB02DC4BA3EE
package com.tiptech.cleandbtool.repositories;

import com.tiptech.cleandbtool.controllers.LogDetailForDataConversion;
import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.dto.SqlValidationResult;
import com.tiptech.cleandbtool.dto.TableColumnNameDTO;
import com.tiptech.cleandbtool.utils.SqlSecurityUtil;
import com.tiptech.cleandbtool.views.uielements.dataconvtool.DataConversionChatWindowLog;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;

public class DataConversionToolRepository {

    private DatabaseConnectionRepository databaseConnection;
    private ConnectionSettings connectionSettings;
    private DataConversionChatWindowLog dataConversionChatWindowLog;
    final static Logger logger = LogManager.getLogger( DataConversionToolRepository.class );

    public DataConversionToolRepository() {
        databaseConnection = new DatabaseConnectionRepository();
        this.connectionSettings = databaseConnection.generateConnection();
        dataConversionChatWindowLog = DataConversionChatWindowLog.getInstance();
    }

    public List<String> getBusinessUnitList() throws Exception {
        List<String> businessUnitList = new ArrayList<>();
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "SELECT DISTINCT gbu.BUSINESS_UNIT FROM G_BUSINESS_UNIT gbu";
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            ResultSet rs = statement.executeQuery(sqlQuery);
            while (rs.next()) {
                String businessUnit = rs.getString("BUSINESS_UNIT");
                businessUnitList.add(businessUnit);
            }
            connection.close();
        } catch (SQLException e) {
            e.printStackTrace();
            LogDetailForDataConversion.appendLog(e.getMessage(), e);
            connection.close();
        }
        return businessUnitList;
    }

    public int getRowCountFromTable(String tableName, List<String> columnNames, List<String> conditionValues, String businessUnit) throws Exception {
        LogDetailForDataConversion.appendLog("Checking if original value exists in base table: " + tableName);
        int rowCount = 0;
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "SELECT COUNT (*) as TOTAL FROM " + tableName +
                "  WHERE BUSINESS_UNIT = ?" +
                getWhereConditionSqlString(columnNames, conditionValues);

        LogDetailForDataConversion.appendSqlLog(sqlQuery);
        try {
            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sqlQuery);
            if (!sqlValidationResult.isValid()) {
                logger.error("Invalid SQL query rejected during update: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            PreparedStatement preparedStatement = connection.prepareStatement(sqlValidationResult.getSanitizedQuery());
            preparedStatement.setString(1,businessUnit);
            ResultSet rs = preparedStatement.executeQuery();
            while (rs.next()) {
                rowCount = rs.getInt("TOTAL");
            }
            LogDetailForDataConversion.appendLog("Completed: Checking if original value exists in base table: " + tableName + "\n");
            connection.close();
        } catch (Exception e) {
            e.printStackTrace();
            LogDetailForDataConversion.appendLog(e.getMessage(), e);
            LogDetailForDataConversion.appendLog("Failed: Checking if original value exists in base table: " + tableName + "\n");
            connection.close();
        }
        return rowCount;
    }

    public String getWhereConditionSqlString(List<String> columnNames, List<String> conditionValues) {
        int idx = 0;
        int numberOfCol = columnNames.size();
        StringBuilder sb = new StringBuilder();
        for (String column : columnNames) {
            if (idx == numberOfCol - 1) {
                sb.append(String.format("  AND %s = %s", column, "\'" + conditionValues.get(idx++) + "\'"));
            } else {
                sb.append(String.format("  AND %s = %s\n", column, "\'" + conditionValues.get(idx++) + "\'"));
            }
        }
        return sb.toString();
    }

    public String getSetSqlString(List<String> columnNames, List<String> newValues) {
        int idx = 0;
        int numberOfCol = columnNames.size();
        StringBuilder sb = new StringBuilder();
        sb.append("  SET");
        for (String column : columnNames) {
            if (idx == numberOfCol - 1) {
                sb.append(String.format("  %s = %s\n", column, "\'" + newValues.get(idx++) + "\'"));
            } else {
                sb.append(String.format("  %s = %s,\n", column, "\'" + newValues.get(idx++) + "\'"));
            }
        }
        return sb.toString();
    }

    public void processDataConversion(List<TableColumnNameDTO> tableColumnNameDTOList, List<String> originalValues,
                                      List<String> newValues, String businessUnit, List<String> failedLogsToAppendEndOfLogFile) {
        Connection connection = null;
        String logString = null;
        try {
            connection = databaseConnection.makeConnection(connectionSettings);
            connection.setAutoCommit(false);
            Statement statement = connection.createStatement();
            for (TableColumnNameDTO tableColumnNameDTO : tableColumnNameDTOList) {
                 String tableName = tableColumnNameDTO.getTableName();
                 List<String> columnNames = tableColumnNameDTO.getColumnNames();
                 logString = getLogString(tableName, columnNames, originalValues, newValues);
                 dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow(logString);
                 executeUpdateWithNewValues(statement, tableName, columnNames,
                         originalValues, newValues, businessUnit);
                 dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Completed: " + logString + "\n");
             }
             connection.commit();
             connection.close();
        } catch (Exception ex) {
            ex.printStackTrace();
            LogDetailForDataConversion.appendLog(ex.getMessage(), ex);
            if (connection != null) {
                try {
                    connection.rollback();
                    connection.close();
                } catch (Exception sqlException) {
                    LogDetailForDataConversion.appendLog(sqlException.getMessage(), sqlException);
                    sqlException.printStackTrace();
                }
            }
            String rollBackLog = getRollbackLogString(originalValues, newValues);
            dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Failed: " + logString);
            dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow(rollBackLog + "\n");
            failedLogsToAppendEndOfLogFile.add(rollBackLog);
        }
    }

    private void executeUpdateWithNewValues(Statement statement, String tableName, List<String> columnNames,
                                           List<String> conditionValues, List<String> newValues,
                                            String businessUnit) throws SQLException {
        String updateQuery = "UPDATE  " + tableName + " " +
                getSetSqlString(columnNames, newValues) +
                "  WHERE BUSINESS_UNIT = ? " +
                getWhereConditionSqlString(columnNames, conditionValues);

        try {
            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateUpdateQuery(updateQuery);
            if (!sqlValidationResult.isValid()) {
                logger.error("Invalid SQL query rejected during update: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            LogDetailForDataConversion.appendSqlLog(updateQuery);

            Connection connection = databaseConnection.makeConnection(connectionSettings);
            PreparedStatement preparedStatement = connection.prepareStatement(sqlValidationResult.getSanitizedQuery());
            preparedStatement.setString(1, businessUnit);
            preparedStatement.executeUpdate();
            connection.close();
        } catch (Exception e) {
            e.printStackTrace();
            LogDetailForDataConversion.appendLog(e.getMessage(), e);
        }
    }

    private String getLogString(String tableName, List<String> columnNames, List<String> originalValues, List<String> newValues) {
        StringBuilder sb = new StringBuilder();
        sb.append("Processing Table: " + tableName);
        sb.append(" and Columns: ").append(String.join(", ", columnNames));
        sb.append(" where original values are: ").append(String.join(", ", originalValues));
        sb.append(" and new values are: ").append(String.join(", ", newValues));
        return sb.toString();
    }

    private String getRollbackLogString(List<String> originalValues, List<String> newValues) {
        StringBuilder sb = new StringBuilder();
        sb.append("Rolling back all the conversion for the combination of");
        sb.append(" original values: ").append(String.join(", ", originalValues));
        sb.append(" and new values: ").append(String.join(", ", newValues));
        return sb.toString();
    }
}
