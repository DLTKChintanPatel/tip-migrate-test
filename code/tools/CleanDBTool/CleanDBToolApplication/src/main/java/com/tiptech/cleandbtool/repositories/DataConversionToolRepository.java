package com.tiptech.cleandbtool.repositories;

import com.tiptech.cleandbtool.controllers.LogDetailForDataConversion;
import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.dto.TableColumnNameDTO;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.utils.Log;
import javafx.scene.control.Tab;

import java.io.StringReader;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class DataConversionToolRepository {

    private DatabaseConnectionRepository databaseConnection;
    private ConnectionSettings connectionSettings;

    public DataConversionToolRepository() {
        databaseConnection = new DatabaseConnectionRepository();
        this.connectionSettings = databaseConnection.generateConnection();
    }

    public List<String> getBusinessUnitList() throws Exception {
        List<String> businessUnitList = new ArrayList<>();
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "select gbu.BUSINESS_UNIT from G_BUSINESS_UNIT gbu \n" +
                "left join G_BUSINESS_UNIT gbu2 on gbu.BUSINESS_UNIT = gbu2.BUSINESS_UNIT \n" +
                "and gbu.BUSINESS_UNIT_REV < gbu2.BUSINESS_UNIT_REV \n" +
                "where gbu2.BUSINESS_UNIT_REV is null \n" +
                "order by gbu.BUSINESS_UNIT";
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
        String sqlQuery = "select count(*) as TOTAL from :tableName \n" +
                "  where BUSINESS_UNIT = :businessUnit \n" +
                getWhereConditionSqlString(columnNames, conditionValues);

        sqlQuery = sqlQuery.replaceAll(":tableName", tableName);
        sqlQuery = sqlQuery.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForDataConversion.appendSqlLog(sqlQuery);
        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            ResultSet rs = statement.executeQuery(sqlQuery);
            while (rs.next()) {
                rowCount = rs.getInt("TOTAL");
            }
            LogDetailForDataConversion.appendLog("Checking if original value exists in base table: " + tableName + " completed");
            connection.close();
        } catch (Exception e) {
            e.printStackTrace();
            LogDetailForDataConversion.appendLog(e.getMessage(), e);
            LogDetailForDataConversion.appendLog("Checking if original value exists in base table: " + tableName + " failed");
            connection.close();
        }
        return rowCount;
    }

    public String getWhereConditionSqlString(List<String> columnNames, List<String> conditionValues) {
        int idx = 0;
        StringBuilder sb = new StringBuilder();
        for (String column : columnNames) {
            sb.append(String.format(" AND %s = %s\n", column, "\'" + conditionValues.get(idx++) + "\'"));
        }
        return sb.toString();
    }

    public String getSetSqlString(List<String> columnNames, List<String> newValues) {
        int idx = 0;
        int numberOfCol = columnNames.size();
        StringBuilder sb = new StringBuilder();
        sb.append(" set ");
        for (String column : columnNames) {
            if (idx == numberOfCol - 1) {
                sb.append(String.format(" %s = %s \n", column, "\'" + newValues.get(idx++) + "\'"));
            } else {
                sb.append(String.format(" %s = %s, \n", column, "\'" + newValues.get(idx++) + "\'"));
            }
        }
        return sb.toString();
    }

    public void processDataConversion(List<TableColumnNameDTO> tableColumnNameDTOList, List<String> originalValues,
                                      List<String> newValues, String businessUnit) {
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
                 executeUpdateWithNewValues(statement, tableName, columnNames,
                         originalValues, newValues, businessUnit, logString);
             }
             connection.commit();
             connection.close();
        } catch (Exception ex) {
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
            LogDetailForDataConversion.appendLog(logString + " Failed");
        }
    }

    private void executeUpdateWithNewValues(Statement statement, String tableName, List<String> columnNames,
                                           List<String> conditionValues, List<String> newValues,
                                            String businessUnit, String logString) throws SQLException {
        LogDetailForDataConversion.appendLog(logString);
        String updateQuery = "update :tableName \n" +
                getSetSqlString(columnNames, newValues) +
                " where BUSINESS_UNIT = :businessUnit" +
                getWhereConditionSqlString(columnNames, conditionValues);

        updateQuery = updateQuery.replaceAll(":tableName", tableName);
        updateQuery = updateQuery.replaceAll(":businessUnit", "\'" + businessUnit + "\'");
        LogDetailForDataConversion.appendSqlLog(updateQuery);
        statement.executeUpdate(updateQuery);
        LogDetailForDataConversion.appendLog("COMPLETED");
    }

    private String getLogString(String tableName, List<String> columnNames, List<String> originalValues, List<String> newValues) {
        StringBuilder sb = new StringBuilder();
        sb.append("Processing Table: " + tableName);
        sb.append(" and Columns: ");
        for (int i = 0; i < columnNames.size(); i++) {
            if (i == columnNames.size() - 1) {
                sb.append(String.format("%s ", columnNames.get(i)));
            } else {
                sb.append(String.format("%s, ", columnNames.get(i)));
            }
        }
        sb.append("where original values are: ");
        for (int i = 0; i < originalValues.size(); i++) {
            if (i == originalValues.size() - 1) {
                sb.append(String.format("%s ", originalValues.get(i)));
            } else {
                sb.append(String.format("%s, ", originalValues.get(i)));
            }
        }
        sb.append("and new values are: ");
        for (int i = 0; i < newValues.size(); i++) {
            if (i == newValues.size() - 1) {
                sb.append(String.format("%s ", newValues.get(i)));
            } else {
                sb.append(String.format("%s, ", newValues.get(i)));
            }
        }
        return sb.toString();
    }
}
