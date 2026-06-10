// LINT_TAG 44AB59F6E2C86239DF95BEC2E1030728F30E0F1A39F48B5E5B2BCF2851B704F4
package com.tiptech.dbupdaterapplication;

import com.tiptech.dbupdaterapplication.util.SqlSecurityUtil;
import com.tiptech.dbupdaterapplication.utils.Enums;
import com.tiptech.dto.SqlValidationResult;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.sql.Connection;
import java.sql.ResultSet;

public class SQLQueryHelper {

    final static Logger logger = LogManager.getLogger( SQLQueryHelper.class );

    public static String getDBTimeZoneOffset(ConnectionSettings connectionSettings) throws Exception{
        String timeZoneOffset = null;
        Connection connection = DatabaseConnection.makeConnection(connectionSettings);
        String sql = null;
        // Match the database-type detection used elsewhere (DatabaseConnection sets the type
        // to lower-case "oracle"/"mssql" for saved connections), so compare case-insensitively
        // and only run the Oracle-specific TO_CHAR when the DB is actually Oracle. Anything else
        // (MSSQL) uses the SQL Server equivalent. (Bug 2624669)
        if(Enums.DATABASE_TYPE.ORACLE.getValue().equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            sql = "SELECT TO_CHAR(SYSTIMESTAMP, 'TZR') FROM dual";
        } else {
            sql = "SELECT FORMAT(SYSDATETIMEOFFSET(), 'zzz')";
        }
        ResultSet queryResult = DatabaseConnection.runSqlQuery(connection, sql);
        if(queryResult.next()) {
            timeZoneOffset = queryResult.getString(1);
        }
        connection.close();
        return timeZoneOffset;
    }


    public static boolean isScriptAlreadyExecuted(ConnectionSettings connectionSettings, String fileName, String version) throws Exception {
        boolean isAlreadyExecuted = false;
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT STARTED, COMPLETED FROM SQL_UPDATE");
        sql.append(" WHERE UPDATE_FILENAME = '").append(fileName).append("'");
        sql.append(" AND VERSION = '").append(version).append("'");
        Connection connection = DatabaseConnection.makeConnection(connectionSettings);

        // Validate SQL query for security before execution
        SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql.toString());
        if (!sqlValidationResult.isValid()) {
            logger.warn("Invalid SQL query rejected during execution: {}", sqlValidationResult.getMessage());
            throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
        }
        ResultSet queryResult = DatabaseConnection.runSqlQuery(connection, sqlValidationResult.getSanitizedQuery());

        if(queryResult.next()) {
            Object started = queryResult.getString(1);
            Object completed = queryResult.getString(2);
            if(started != null && completed != null) {
                isAlreadyExecuted = true;
            }
        }
        return isAlreadyExecuted;
    }
}
