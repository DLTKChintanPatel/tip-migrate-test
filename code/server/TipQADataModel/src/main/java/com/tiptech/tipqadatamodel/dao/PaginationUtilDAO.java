package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.dto.PaginationQueryParams;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "paginationUtilDAO")
@Transactional
public class PaginationUtilDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(UtilDAO.class);

    /**
     * SFE-PERF: a split-count pagination query is logged (at DEBUG, with the "SFE-PERF SLOW" marker)
     * only when its total DB time meets or exceeds this many milliseconds. Tune to taste — lower to
     * capture more, raise to capture only egregious cases. Set to 0 to log every split query.
     */
    private static final long SFE_PERF_SLOW_THRESHOLD_MS = 1000L;

    public ObjectMapper objectMapper = new ObjectMapper();

    @Autowired
    private ExportLicenseDAO exportLicenseDAO;

    public static CteQueryResponseDTO getCountryCodeByLoginIdCTE(String cteName, String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT COUNTRY_CODE \n" +
                "    FROM AC_ID_COUNTRY_CODE_REL " + lockString + " \n" +
                "    WHERE LOGINID = :loginId \n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    public static CteQueryResponseDTO getBusinessUnitsCTE(String cteName, String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT DISTINCT BUSINESS_UNIT \n" +
                "    FROM G_BUSINESS_UNIT " + lockString + "\n" +
                "    WHERE BUSINESS_UNIT IN (:buList) \n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    // Retrieve item master information and categorize items based on country code and proprietary status
    public static CteQueryResponseDTO getItemMastersCTE(String cteName, String lockString, String tableName, String pnColumnName,
                                                        boolean useOrigBu, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT \n" +
                "        PART_NUMBER,\n" +
                "        COUNTRY_CODE,\n" +
                "        PROPRIETARY,\n" +
                "        CASE \n" +
                "            WHEN COUNTRY_CODE IS NULL OR COUNTRY_CODE = '' THEN 0\n" +
                "            ELSE 1\n" +
                "        END AS HAS_COUNTRY_CODE\n" +
                "    FROM G_ITEM_MASTER " + lockString + "\n" +
                " WHERE 1=1\n");
        if (!isNullorEmpty(tableName) && !isNullorEmpty(pnColumnName)) {
            sql.append("    AND PART_NUMBER IN (SELECT " + pnColumnName + " FROM " + tableName + " " + lockString + " ");
            if (useOrigBu) {
                sql.append("        WHERE ORIG_BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + "))\n");
            } else {
                sql.append("        WHERE BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + "))\n");
            }
        }
        sql.append("    AND BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + ")\n");
        sql.append(")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    // Retrieve relevant export license information
    public static CteQueryResponseDTO getExportLicensesCTE(String cteName, String lockString, String currentDate, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT DISTINCT\n" +
                "        EL.EXPORT_LICENSE,\n" +
                "        ELD.PART_NUMBER,\n" +
                "        ELD.COUNTRY_CODE,\n" +
                "        EL.EXPORT_DATE_VALID,\n" +
                "        ELD.PERMISSION,\n" +
                "        ELD.RECORD_TYPE,\n" +
                "        ELD.LOGINID,\n" +
                "        CASE \n" +
                "            WHEN ELD.PART_NUMBER IS NULL OR ELD.PART_NUMBER = '' THEN 1 -- Global license\n" +
                "            ELSE 0 -- Specific license\n" +
                "        END AS IS_GLOBAL_LICENSE\n" +
                "    FROM AC_EXPORT_LICENSE EL " + lockString + "\n" +
                "    LEFT JOIN AC_EXPORT_LICENSE_DETAIL ELD " + lockString + " ON (ELD.BUSINESS_UNIT = EL.BUSINESS_UNIT AND ELD.ELSN = EL.ELSN)\n" +
                "    WHERE EL.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + ")\n" +
                "    AND EL.R_STATUS = 'A'\n" +
                "    AND EL.IS_LICENSE_DELETED = 'F'\n" +
                "    AND EL.EXPORT_DATE_VALID >= " + currentDate + "\n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    // Check if export control is active
    public static CteQueryResponseDTO getExportControlActiveCTE(String cteName, String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" " + cteName + " AS (\n" +
                    "    SELECT TOP 1 CASE WHEN ACTIVATE_EXPORT_CONTROL='T' THEN 1 ELSE 0 END ACTIVATE_EXPORT_CONTROL\n" +
                    "    FROM G_SETUP " + lockString + "\n" +
                    "    ORDER BY GSETUP_SN DESC\n" +
                    ")");
        } else {
            // Oracle: ROWNUM filter in WHERE applies before ORDER BY, so wrap in subquery to sort first
            sql.append(" " + cteName + " AS (\n" +
                    "    SELECT CASE WHEN ACTIVATE_EXPORT_CONTROL='T' THEN 1 ELSE 0 END ACTIVATE_EXPORT_CONTROL\n" +
                    "    FROM (SELECT ACTIVATE_EXPORT_CONTROL FROM G_SETUP " + lockString + " ORDER BY GSETUP_SN DESC)\n" +
                    "    WHERE ROWNUM = 1\n" +
                    ")");
        }
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    public static CteQueryResponseDTO getSecurityGroupInfoCTE(String cteName, String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT \n" +
                "        CASE WHEN ALLOW_PROPRIETARY_ATTACHMENTS = 'T' THEN 1 ELSE 0 END AS ALLOW_PROPRIETARY_ATTACHMENTS \n" +
                "    FROM AC_SECURITY_GROUP " + lockString + "\n" +
                "    WHERE SECURITY_GROUP IN (SELECT SECURITY_GROUP FROM AC_ID_SECGRP_REL " + lockString + " WHERE LOGINID = :loginId) \n" +
                "    AND BUSINESS_UNIT =:businessUnit AND R_Status = 'A' \n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }
    public String parseFilterOptionsToSqlString(JsonNode filterOptions, Map<String, Map<String,String>> columnMapping, Map<String, Object> filterParameters) {
        return parseFilterOptionsToSqlString( filterOptions,  columnMapping,  false, filterParameters);
    }

    public String parseFilterOptionsToSqlString(JsonNode filterOptions, Map<String, Map<String,String>> columnMapping, boolean shouldSkipDateConversion,
                                                Map<String, Object> filterParameters) {
        if (filterOptions.isArray() && filterOptions.size() == 3 && filterOptions.get(1).isTextual()
                && isComparisonOperator(filterOptions.get(1).asText())) {
            StringBuilder dbColumnInfo = new StringBuilder();
            String columnName = filterOptions.get(0).asText();
            Map<String, String> mappedColumn = columnMapping.get(columnName);
            if (mappedColumn == null) {
                mappedColumn = DynamicColumnManager.getDynamicColumnProperties(columnName);
            }

            if (mappedColumn == null) {
                // #columnName will be replaced by the filterClauseModifier function
                dbColumnInfo.append("#").append(columnName);
            } else {
                Pair<String, List<String>> filteringTableAndColumns = getTableAndColumnsNameForFiltering(mappedColumn);
                dbColumnInfo.append(getFilterConditionSqlString(filteringTableAndColumns.getLeft(), filteringTableAndColumns.getRight()));
            }

            StringBuilder baseResultInfo = new StringBuilder();
            String operator = filterOptions.get(1).asText();
            boolean skipDateConversion = mappedColumn != null && "true".equals(mappedColumn.get("skipDateConversion")) || shouldSkipDateConversion;

            JsonNode filterValueNode = filterOptions.get(2);
            String dataType = mappedColumn != null ? mappedColumn.get("dataType") : null;
            if ("number".equals(dataType) && filterValueNode.isTextual() && !isNumericInput(filterValueNode.asText())) {
                return "1=0";
            }

            // Pass column metadata to handle boolean-to-number conversion for numeric columns
            String filterValue = getFilterValue(operator, filterValueNode, skipDateConversion, filterParameters, mappedColumn);

            if ("contains".equals(operator) || operator.equals("startswith") || operator.equals("endswith")) {
                baseResultInfo.append("LOWER(").append(dbColumnInfo).append(") ").append("LIKE")
                        .append(" LOWER(").append(filterValue).append(") ");
            } else if ("notcontains".equals(operator)) {
                baseResultInfo.append("LOWER(").append(dbColumnInfo).append(") ").append("NOT LIKE")
                        .append(" LOWER(").append(filterValue).append(") ");
            } else {
                String leftExpr = dbColumnInfo.toString();
                if ("'null'".equals(filterValue)) {
                    filterValue = "NULL";
                    operator = "=".equals(operator) ? "IS" : "<>".equals(operator) ? "IS NOT" : operator;
                } else if (isNumberStoredAsString(mappedColumn)) {
                    // The column is presented as numeric but is physically VARCHAR (e.g. the generic
                    // custom-data ELEMENT_VALUE store). Comparing it directly against a numeric literal
                    // makes SQL Server / Oracle implicitly convert the VARCHAR column to numeric for
                    // every scanned row, which throws "Error converting data type varchar to numeric"
                    // (ORA-01722) the moment a non-numeric/blank value is streamed back during
                    // ResultSet.next(). A safe, NULL-returning convert keeps the comparison numeric
                    // while letting non-numeric rows simply fall out instead of aborting the page query.
                    leftExpr = wrapSafeNumericConvert(leftExpr);
                }
                baseResultInfo.append(leftExpr + " " + operator + " " + filterValue);
            }

            return baseResultInfo.toString();
        }
        StringBuilder filterString = new StringBuilder();
        filterOptions = removeNullFromFilterOption(filterOptions);
        shouldSkipDateConversion = shouldSkipDateConversionForDatetimeFilter(filterOptions);
        for (int i = 0; i < filterOptions.size(); i++) {
            JsonNode element = filterOptions.get(i);

            if (element.isTextual() && isLogicalOperator(element.asText())) {
                // Logical operator (and/or)
                filterString.append(" ").append(element.asText().toUpperCase()).append(" ");
            } else if (element.isArray()) {
                // Recursively handle nested arrays
                filterString.append("(").append(parseFilterOptionsToSqlString(element, columnMapping, shouldSkipDateConversion, filterParameters)).append(")");
                shouldSkipDateConversion = false;
            }
        }

        return filterString.toString();
    }

    /**
        Skip date conversion for datetime column filter when users filter dates with a timestamp of "00:00:00".
        When users apply a date filter with the timestamp "00:00:00", the grid prepares the filter string
        like this: [[\"columnName\",\">=\",\"01/01/1970 00:00:00\"],\"and\",[\"columnName\",\"<\",\"01/01/1970 00:01:00\"]]
    */

    private boolean shouldSkipDateConversionForDatetimeFilter(JsonNode filterOptions) {
        if (filterOptions.isArray()
                && filterOptions.size() == 3
                && filterOptions.get(1).isTextual()
                && "and".equals(filterOptions.get(1).asText())
                && filterOptions.get(0).isArray()
                && filterOptions.get(0).size() == 3
                && DateUtils.isValidDate(filterOptions.get(0).get(2).asText())
                && filterOptions.get(2).isArray()
                && filterOptions.get(2).size() == 3
                && DateUtils.isValidDate(filterOptions.get(2).get(2).asText())
        ) {
            Date date1 = dateUtils.parseToUserTimeZone(filterOptions.get(0).get(2).asText());
            Date date2 = dateUtils.parseToUserTimeZone(filterOptions.get(2).get(2).asText());
            if (!isNull(date1) && !isNull(date2)) {
                return DateUtils.removeTime(date1).compareTo(date1) == 0 && DateUtils.getDifferenceBetweenDatesInMinutes(DateUtils.removeTime(date2), date2) == 1;
            }
        }
        return false;
    }
    /**
     * Removes null nodes from the given filter option. E.g.: [null, 'or', ['amsn', '=', 105]] -> [['amsn', '=', 105]]
     *
     * @param filterOption The filter option to remove null nodes from.
     * @return The filter option with null nodes removed.
     */
    public JsonNode removeNullFromFilterOption(JsonNode filterOption) {
        ArrayNode arrayNode = (ArrayNode) filterOption;
        for (int i = 0; i < arrayNode.size(); i++) {
            if (isLogicalOperator(arrayNode.get(i).asText())) {
                boolean isNullFound = false;
                if (i > 0 && arrayNode.get(i - 1).isNull()) {
                    arrayNode.remove(i - 1);
                    isNullFound = true;
                    i--;
                }
                if ( i + 1 < arrayNode.size() && arrayNode.get(i + 1).isNull()) {
                    arrayNode.remove(i + 1);
                    isNullFound = true;
                }
                if (isNullFound) {
                    arrayNode.remove(i);
                    i++;
                }
            }
        }
        return arrayNode;
    }

    public String getFilterConditionSqlString(String tableName, List<String> columnNames) {
        StringBuilder sql = new StringBuilder();
        if (columnNames.size() > 1) {
            List<String> filterColStrList = new ArrayList<>();

            for (int i = 0; i < columnNames.size(); i++) {
                StringBuilder filterStr = new StringBuilder();
                filterStr.append("COALESCE(")
                    .append(tableName)
                    .append(".")
                    .append(columnNames.get(i))
                    .append(", '')");

                if (i < columnNames.size() - 1) {
                    filterColStrList.add(getSqlToAddSpaceAfterNonNullValue(filterStr.toString()).toString());
                } else {
                    filterColStrList.add(filterStr.toString());
                }
            }

            sql.append(getNestedConcatString(filterColStrList));
        } else {
            sql.append(tableName).append(".").append(columnNames.get(0));
        }
        return sql.toString();
    }

    private String getFilterValue(String operator, JsonNode filterValueNode, boolean skipDateConversion,
                                  Map<String, Object> filterParameters, Map<String, String> columnMetadata) {
        String filterValue = "";
        // Handle numbers and strings
        if (filterValueNode.isNumber()) {
            if ("contains".equals(operator)) {
                String paramName = "filterParam" + filterParameters.size();
                filterParameters.put(paramName, "%" + filterValueNode.asText() + "%");
                filterValue = ":" + paramName;
            } else {
                filterValue = filterValueNode.asText();
            }
        } else if (filterValueNode.isBoolean()) {
            String dataType = columnMetadata != null ? columnMetadata.get("dataType") : null;
            if ("number".equals(dataType)) {
                filterValue = filterValueNode.asBoolean() ? "1" : "0";
            } else {
                filterValue = filterValueNode.asBoolean() ? "'T'" : "'F'";
            }
        } else if (DateUtils.isValidDate(filterValueNode.asText())) {
            // Handle date values - dates are already validated so no escaping needed
            /*
                Skip date conversion for datetime column filter when users filter dates with a timestamp of "00:00:00".
                When users apply a date filter with the timestamp "00:00:00", the grid prepares the filter string
                like this: "00:00:00" >= column and column < "00:01:00"
            */
            Date date = dateUtils.parseToUserTimeZone(filterValueNode.asText());
            boolean isTimeDifferenceOneMinute = DateUtils.getDifferenceBetweenDatesInMinutes(DateUtils.removeTime(date), date) == 1;  // Identified the pattern "00:01:00"
            if ("<".equals(operator) && isTimeDifferenceOneMinute) {
               skipDateConversion = true;
            }
            String value = normalizeDateString(filterValueNode.asText(), skipDateConversion);
            filterValue = isMSSQLDatabase() ? "'" + value + "'" :
                    "TO_DATE('" +  value + "', 'YYYY-MM-DD HH24:MI:SS')";
        } else {
            // Handle user input
            String paramName = "filterParam" + filterParameters.size();
            String userInput = filterValueNode.asText();
            if ("contains".equals(operator) || "notcontains".equals(operator)) {
                filterParameters.put(paramName, "%" + userInput + "%");
            } else if ("startswith".equals(operator)) {
                filterParameters.put(paramName, userInput + "%");
            } else if ("endswith".equals(operator)) {
                filterParameters.put(paramName, "%" + userInput);
            } else if (!"null".equalsIgnoreCase(userInput)) {
                filterParameters.put(paramName, userInput);
            }
            filterValue = "null".equalsIgnoreCase(userInput) ? "'" + userInput + "'" : ":" + paramName;
        }
        return filterValue;
    }

    /**
     * Handle GT Process special fields returning ParameterizedFilter.
     * Returns both the SQL filter string and parameter bindings for special fields like
     * inspStatus and procedureCodeToDisplay.
     *
     * @param filterOption JSON filter string from DevExtreme
     * @return ParameterizedFilter containing filter string and parameter bindings, or null if not a special field
     */
    public ParameterizedFilter handleGtProcessSpecialFields(String filterOption) {
        try {
            JsonNode rootNode = objectMapper.readTree(filterOption);

            if (rootNode.isArray() && rootNode.size() == 3) {
                String fieldName = rootNode.get(0).asText();
                if ("inspStatus".equals(fieldName)) {
                    String filterString = generateInspStatusFilter(rootNode);
                    return new ParameterizedFilter(filterString, new HashMap<>());
                } else if ("procedureCodeToDisplay".equals(fieldName)) {
                    Map<String, Object> filterParameters = new HashMap<>();
                    String filterString = generateProcedureCodeFilter(rootNode, filterParameters);
                    return new ParameterizedFilter(filterString, filterParameters);
                }
            }
            return null;

        } catch (Exception e) {
            logger.error("Error handling GT Process special fields: " + e.getMessage(), e);
            return null;
        }
    }

    /**
     * Generate SQL filter for inspStatus field based on business logic
     */
    private String generateInspStatusFilter(JsonNode filterNode) {
        if (filterNode.isArray() && filterNode.size() >= 3) {
            String fieldName = filterNode.get(0).asText();
            String operator = filterNode.get(1).asText();
            String value = filterNode.get(2).asText().toUpperCase().trim();

            if ("inspStatus".equals(fieldName)) {
                logger.info("Processing inspStatus filter with value: " + value);
                
                switch (value) {
                    case "W": // Waiting - No calibration record exists
                        return "(GT_CAL_RECORD.GTSN = 0 OR GT_CAL_RECORD.GTSN IS NULL)";
                        
                    case "S": // Started - Calibration started but not completed
                        return "(GT_CAL_RECORD.GTSN > 0 AND (GT_CAL_RECORD.CAL_COMPLETE IS NULL OR GT_CAL_RECORD.CAL_COMPLETE != 'Y'))";
                        
                    case "C": // Completed - Calibration completed
                        return "(GT_CAL_RECORD.GTSN > 0 AND GT_CAL_RECORD.CAL_COMPLETE = 'Y')";
                        
                    default:
                        logger.warn("Invalid inspStatus filter value: " + value);
                        return "1=0"; // Return no results for invalid values
                }
            }
        }
        return null;
    }

    /**
     * Generate SQL filter for procedureCodeToDisplay field
     * Business Logic: Maps to either crCommRefNum (PM) or commRefNum (Calibration) based on context
     */
    private String generateProcedureCodeFilter(JsonNode filterNode, Map<String, Object> filterParameters) {
        if (filterNode.isArray() && filterNode.size() >= 3) {
            String fieldName = filterNode.get(0).asText();
            String operator = filterNode.get(1).asText();
            String value = filterNode.get(2).asText();

            if ("procedureCodeToDisplay".equals(fieldName)) {
                logger.info("Processing procedureCodeToDisplay filter with value: " + value);

                // Register two bound parameters (one for each column we're searching)
                String paramName1 = registerBoundFilterParameter(value, operator, filterParameters);
                String paramName2 = registerBoundFilterParameter(value, operator, filterParameters);

                // Generate parameterized filter conditions for both columns
                String pmCommRefFilter = buildParameterizedColumnFilter("GT_PREVENT_MAINTENANCE.COMM_REF_NUM", operator, paramName1);
                String calCommRefFilter = buildParameterizedColumnFilter("GT_MASTER.COMM_REF_NUM", operator, paramName2);

                // Return OR condition to search both fields
                return "(" + pmCommRefFilter + " OR " + calCommRefFilter + ")";
            }
        }
        return null;
    }

    private Pair<String, List<String>> getTableAndColumnsNameForFiltering(final Map<String, String> mappedColumn) {
        String tableName = "";
        List<String> columnNames = new ArrayList<>();
        if (mappedColumn != null) {
            tableName = mappedColumn.get("dbName");
            mappedColumn.keySet()
                    .stream()
                    .sorted()
                    .forEach(key -> {
                        if (key.contains("columnName")) {
                            columnNames.add(mappedColumn.get(key));
                        }
                    });
        }
        return new Pair<>(tableName, columnNames);
    }

    public static boolean isComparisonOperator(String operator) {
        return operator.equals("=") || operator.equals("<") || operator.equals(">") || operator.equals("<=")
                || operator.equals(">=") || operator.equals("<>") || operator.equals("contains")
                || operator.equals("notcontains") || operator.equals("startswith") || operator.equals("endswith");
    }

    public static boolean isLogicalOperator(String operator) {
        return operator.equalsIgnoreCase("and") || operator.equalsIgnoreCase("or");
    }

    public ArrayList<Pair<String, String>> getSortOptions(String sortOptionsString) {
        ArrayList<Pair<String, String>> result = new ArrayList<>();
        try {
            JsonNode orderList = objectMapper.readTree(sortOptionsString);
            if (orderList.isArray() && orderList.size() > 0) {

                for (JsonNode item : orderList) {
                    String sortSelector = item.get("selector").asText();
                    String sortOrder = item.get("desc").asBoolean() ? "DESC" : "ASC";
                    result.add(new Pair<>(sortSelector, sortOrder));
                }
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
        return result;
    }

    public String getSortQueryString(Map<String, String> columnInfo, String sortOrder, String mainResultAlias,
                                     boolean firstOrder) {
        Pair<List<String>, List<String>> aliasAndColumnNames = getAliasAndColumnNames(columnInfo);
        List<String> sortingColumn = aliasAndColumnNames.getRight();
        if (aliasAndColumnNames.getLeft().size() > 0) {
            sortingColumn = aliasAndColumnNames.getLeft();
        }

        StringBuilder sql = new StringBuilder(2048);
        sql.append(firstOrder ? "ORDER BY " : ", ");
        if (sortingColumn.size() == 1) {
            String columnExpression = mainResultAlias + "." + sortingColumn.get(0);
            // Bug 2441819: Apply case-insensitive sorting for string columns when dataType is available
            if (columnInfo != null && "string".equals(columnInfo.get("dataType"))) {
                // Handle NULL values properly in case-insensitive sorting
                columnExpression = "UPPER(COALESCE(" + columnExpression + ", ''))";
            }
            sql.append(columnExpression + " " + sortOrder);
            
            // Add Oracle-specific NULL handling to match SQL Server behavior
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                if ("ASC".equalsIgnoreCase(sortOrder)) {
                    sql.append(" NULLS FIRST");  // Blanks first in ascending
                } else {
                    sql.append(" NULLS LAST");   // Blanks last in descending  
                }
            }
            sql.append("\n");
        } else {
            List<String> sortColStrList = new ArrayList<>();
            for (int idx = 0; idx < sortingColumn.size(); idx++) {
                String columnName = sortingColumn.get(idx);
                StringBuilder sortStr = new StringBuilder();

                sortStr.append("COALESCE(" + mainResultAlias + "." + columnName + ", '')");
                if (idx < sortingColumn.size() - 1) {
                    sortColStrList.add(getSqlToAddSpaceAfterNonNullValue(sortStr.toString()).toString());
                } else {
                    sortColStrList.add(sortStr.toString());
                }
            }

            StringBuilder concatExpression = getNestedConcatString(sortColStrList);
            // Bug 2441819: Apply case-insensitive sorting for concatenated firstname/lastname columns
            boolean hasNameColumns = sortingColumn.stream().anyMatch(colName -> 
                "FIRSTNAME".equalsIgnoreCase(colName) || "LASTNAME".equalsIgnoreCase(colName));
            if (hasNameColumns) {
                sql.append("UPPER(").append(concatExpression).append(")");
            } else {
                sql.append(concatExpression);
            }
            sql.append(" " + sortOrder);
            
            // Add Oracle-specific NULL handling to match SQL Server behavior  
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                if ("ASC".equalsIgnoreCase(sortOrder)) {
                    sql.append(" NULLS FIRST");  // Blanks first in ascending
                } else {
                    sql.append(" NULLS LAST");   // Blanks last in descending  
                }
            }
        }
        return sql.toString();
    }

    private Pair<List<String>, List<String>> getAliasAndColumnNames(Map<String, String> columnInfo) {
        List<String> aliasNames = new ArrayList<>();
        List<String> columnNames = new ArrayList<>();
        if (columnInfo != null) {
            columnInfo.keySet()
                    .stream()
                    .sorted()
                    .forEach(key -> {
                        if (key.contains("aliasName")) {
                            aliasNames.add(columnInfo.get(key));
                        } else if (key.contains("columnName")) {
                            columnNames.add(columnInfo.get(key));
                        }
                    });
        }
        return new Pair<>(aliasNames, columnNames);
    }

    public void getSkipAndTakeRowQueryString(Map<String, String> loadOptions,StringBuilder sql) {
        sql.append(" OFFSET :skipRows ROWS ");
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            sql.append(" FETCH NEXT :takeRows ROWS ONLY ");
        }
    }

    public String getPaginatedResultsQueryString(String finalResultCte, String aliasName) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT " + aliasName + ".*, \n");
        sql.append(" COUNT(*) OVER () AS TotalCount \n");
        sql.append(" FROM " + finalResultCte + " " + aliasName + "\n");
        return sql.toString();
    }

    public void updateEnumWithCustomFields(List<SelectDTO> selectDTOList) {
        for (SelectDTO entry: selectDTOList) {
            String[] dbProperties = entry.getDbField().split("\\.");
            if (dbProperties.length == 2) {
                String dbField = dbProperties[0];
                String dbColumn = dbProperties[1];
                DynamicColumnManager.addDynamicColumn(entry.getDisplayKey(), Map.of("dbName", dbField, "columnName1", dbColumn, "aliasName1", entry.getSelectAs()));
            }
        }
    }

    public String normalizeDateString (String isoString, boolean skipConvert) {
        if (isoString == null || isoString.isEmpty()) {
            return null;
        }

        Date date = dateUtils.parseToUserTimeZone(isoString);
        if (date == null) {
            throw new IllegalArgumentException("Invalid date format: " + isoString);
        }
        if (!skipConvert) {
            date = dateUtils.convertToUTCTimezone(date);
        }
        return dateUtils.convertDateToString(date, "yyyy-MM-dd HH:mm:ss");
    }

    private boolean isNumericInput(String input) {
        if (input == null || input.trim().isEmpty()) {
            return false;
        }
        try {
            new java.math.BigDecimal(input.trim());
            return true;
        } catch (NumberFormatException e) {
            return false;
        }
    }

    /**
     * True when a mapped column is presented to the UI as a number but is physically stored as a
     * VARCHAR (e.g. the generic custom-data {@code ELEMENT_VALUE} value store). Such columns must
     * not be compared directly against a numeric literal — see {@link #wrapSafeNumericConvert}.
     * The flag is opt-in: only column maps that explicitly set {@code storedAsString=true} are
     * affected, so genuinely numeric columns keep their existing (sargable) comparison.
     */
    private boolean isNumberStoredAsString(Map<String, String> mappedColumn) {
        return mappedColumn != null
                && "number".equals(mappedColumn.get("dataType"))
                && "true".equals(mappedColumn.get("storedAsString"));
    }

    /**
     * Wraps a column expression in a database-appropriate, error-free numeric conversion. Rows whose
     * stored text is not a valid number convert to {@code NULL} (and therefore never satisfy a
     * numeric comparison) rather than aborting the whole result set. SQL Server uses
     * {@code TRY_CONVERT}; Oracle (12.2+) uses {@code TO_NUMBER(... DEFAULT NULL ON CONVERSION ERROR)}.
     */
    private String wrapSafeNumericConvert(String columnExpression) {
        if (isMSSQLDatabase()) {
            return "TRY_CONVERT(DECIMAL(38,10), " + columnExpression + ")";
        }
        return "TO_NUMBER(" + columnExpression + " DEFAULT NULL ON CONVERSION ERROR)";
    }

    /**
     * Executes a paginated SQL query using the provided parameters.
     *
     * <p>This method builds a complex SQL query using Common Table Expressions (CTEs),
     * applies filtering, sorting, and pagination, and then executes it to retrieve
     * the desired data. It supports advanced features such as dynamic filtering,
     * export restrictions, and customizable query behavior via functional interfaces.</p>
     *
     * @param params A container object encapsulating the following:
     *               <ul>
     *                 <li><b>qOptions</b>: Query options such as selected fields, criteria, parameters, and date ranges</li>
     *                 <li><b>loadOptions</b>: Pagination details including skip, take, filter, and sort options</li>
     *                 <li><b>exportingData</b>: Indicates whether data is being exported (affects pagination logic)</li>
     *                 <li><b>baseCte</b>: The base Common Table Expression used to construct the query</li>
     *                 <li><b>defaultOrderByColumn</b>: Default column to use for sorting if none is specified</li>
     *                 <li><b>columnMapping</b>: Maps display column names to actual database column metadata</li>
     *                 <li><b>filterClauseModifier</b>: Function to modify the filter clause before it's applied</li>
     *                 <li><b>sortClauseModifier</b>: Function to modify the sort clause before it's applied</li>
     *                 <li><b>exportRestrictionConfig</b>: Configuration for filtering out export-restricted records</li>
     *                 <li><b>additionalFilterApplier</b>: Function to apply additional filters to the query</li>
     *                 <li><b>queryParameterSetter</b>: Consumer function for setting custom query parameters</li>
     *               </ul>
     *
     * @return A list of {@code Object[]} where each array represents a row of query results.
     *         The last element in each array typically contains the total row count for pagination.
     */
    public List<Object[]> executePaginationQuery(PaginationQueryParams params) {
        if (params.isSplitCountQuery()) {
            return executeSplitPaginationQuery(params);
        }
        QueryOptionsDTO qOptions = params.getqOptions();
        if (qOptions != null && qOptions.getSelects() != null) {
            updateEnumWithCustomFields(qOptions.getSelects());
        }

        Map<String, String> loadOptions = params.getLoadOptions();
        String filterString = "";
        Map<String, Object> filterParams = new HashMap<>();
        if (loadOptions != null && loadOptions.containsKey("filter")) {
            ParameterizedFilter filterCriteria = getFilterStringWithParameters(loadOptions.get("filter"), params.getColumnMapping());
            filterString = filterCriteria.getFilterString();
            filterParams = filterCriteria.getParameters();
            if (params.getFilterClauseModifier() != null) {
                filterString = params.getFilterClauseModifier().apply(filterString);
            }
        }

        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions != null && loadOptions.containsKey("sort")) {
            sortOptions = getSortOptions(loadOptions.get("sort"));
        }

        long takeRows = 0;
        if (loadOptions != null && !loadOptions.isEmpty() && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }

        long skipRows = 0;
        if (loadOptions != null && !loadOptions.isEmpty() && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }

        StringBuilder sql = new StringBuilder(2048);
        sql.append("WITH \n");
        sql.append(params.getBaseCte().getQueryString()).append(" \n");

        if (qOptions != null && qOptions.getCriteria() != null && !params.isSkipQoptionsCriteria()) {
            for (String crit : qOptions.getCriteria()) {
                sql.append(crit);
                sql.append("\n");
            }
        }

        if (!isNullorEmpty(filterString)) {
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }

        sql.append(")");

        String finalCteName = params.getBaseCte().getCteName();
        if (params.getExportRestrictionConfig() != null) {
            finalCteName = "exportUnrestrictedCte";
            appendExportRestrictionSql(params, sql, finalCteName);
        }

        if (params.getAdditionalFilterApplier() != null) {
            final String newCteName = "additionalFilteringCte";
            sql.append(params.getAdditionalFilterApplier().apply(finalCteName, newCteName));
            finalCteName = newCteName;
        }

        final String queryAlias = "PR";
        sql.append(getPaginatedResultsQueryString(finalCteName, queryAlias));

        appendSortClause(sql, params, sortOptions, queryAlias);

        if (!Boolean.TRUE.equals(params.getExportingData())) {
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                // SQL Server: use named parameters for OFFSET/FETCH
                getSkipAndTakeRowQueryString(loadOptions, sql);
            } else {
                // Oracle: embed literal values to avoid Hibernate named-parameter recognition issues
                sql.append(" OFFSET ").append(skipRows).append(" ROWS ");
                if (takeRows > 0) {
                    sql.append("FETCH NEXT ").append(takeRows).append(" ROWS ONLY ");
                }
            }
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery<Object[]> query = session.createNativeQuery(sql.toString(), Object[].class);

        if (!Boolean.TRUE.equals(params.getExportingData())
                && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            query.setParameter("skipRows", skipRows);
            if (takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }

        if (qOptions != null && qOptions.getLists() != null) {
            Map<String, List> vars = qOptions.getLists();
            for (var entry : vars.entrySet()) {
                query.setParameterList(entry.getKey(), entry.getValue());
            }
        }

        if (qOptions != null && qOptions.getDates() != null) {
            Map<String, Date> dates = qOptions.getDates();
            for (var entry : dates.entrySet()) {
                query.setParameter(entry.getKey(), entry.getValue());
            }
        }
        for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }

        if (params.getQueryParametersSetter() != null) {
            params.getQueryParametersSetter().accept(query);
        }

        return  query.list();
    }

    /**
     * Split-query variant of {@link #executePaginationQuery(PaginationQueryParams)}: runs the
     * total-row count as a separate query, then runs the data query for the requested page only.
     * This lets the database choose a TOP-N sort for the data query instead of materializing the
     * entire base CTE (as <code>COUNT(*) OVER ()</code> forces), and short-circuits the data
     * fetch entirely when the count is zero. Opt in via {@code splitCountQuery(true)} on the
     * builder.
     */
    private List<Object[]> executeSplitPaginationQuery(PaginationQueryParams params) {
        QueryOptionsDTO qOptions = params.getqOptions();
        if (qOptions != null && qOptions.getSelects() != null) {
            updateEnumWithCustomFields(qOptions.getSelects());
        }

        Map<String, String> loadOptions = params.getLoadOptions();
        String filterString = "";
        Map<String, Object> filterParams = new HashMap<>();
        if (loadOptions != null && loadOptions.containsKey("filter")) {
            ParameterizedFilter filterCriteria = getFilterStringWithParameters(loadOptions.get("filter"), params.getColumnMapping());
            filterString = filterCriteria.getFilterString();
            filterParams = filterCriteria.getParameters();
            if (params.getFilterClauseModifier() != null) {
                filterString = params.getFilterClauseModifier().apply(filterString);
            }
        }

        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions != null && loadOptions.containsKey("sort")) {
            sortOptions = getSortOptions(loadOptions.get("sort"));
        }

        long takeRows = 0;
        if (loadOptions != null && !loadOptions.isEmpty() && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }

        long skipRows = 0;
        if (loadOptions != null && !loadOptions.isEmpty() && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }

        CteQueryResponseDTO countBase = chooseCountBaseCte(params, qOptions, filterString);

        // SFE-PERF: identify which split-count consumer this is (e.g. baseSfeWoListCte) and whether
        // the lean count CTE was selected, so a slow Qarbon request can be pinpointed from the logs.
        String perfCte = params.getBaseCte() != null ? params.getBaseCte().getCteName() : "unknown";
        boolean leanCountCte = countBase == params.getCountBaseCte();

        StringBuilder countWithSql = new StringBuilder(2048);
        String countFinalCteName = buildBaseWithChain(params, countBase, qOptions, filterString, countWithSql);

        Session session = sessionFactory.getCurrentSession();

        StringBuilder countSql = new StringBuilder(countWithSql).append(" SELECT COUNT(*) FROM ").append(countFinalCteName);
        NativeQuery<Object> countQuery = session.createNativeQuery(countSql.toString(), Object.class);
        bindCommonParameters(countQuery, qOptions, filterParams, params);
        long countStart = System.currentTimeMillis();
        Object countResult = countQuery.uniqueResult();
        long countMs = System.currentTimeMillis() - countStart;
        long totalCount = (countResult instanceof Number) ? ((Number) countResult).longValue() : 0L;

        if (totalCount == 0L && !Boolean.TRUE.equals(params.getExportingData())) {
            // Fast empty result; only emit a line if even the count itself was slow.
            logSlowSfeQuery(perfCte, "split-data(zero-count)", leanCountCte, totalCount, 0, skipRows, takeRows,
                    countMs, "countMs=" + countMs);
            return new ArrayList<>();
        }

        // Deferred join (late row lookup): when eligible, page the primary keys using the lean
        // count chain (no aggregation joins), then re-fetch the full rows — joining the expensive
        // aggregations — for only the page's keys. Falls back to the regular split data query below
        // for non-PK ordering, aggregation-referencing filters, or exports.
        if (isDeferredJoinEligible(params, countBase, sortOptions)) {
            return executeDeferredJoinDataQuery(params, qOptions, loadOptions, filterString, filterParams,
                    countWithSql, countFinalCteName, totalCount, skipRows, takeRows, session, perfCte, leanCountCte, countMs);
        }

        StringBuilder baseSql = new StringBuilder(2048);
        String finalCteName = buildBaseWithChain(params, params.getBaseCte(), qOptions, filterString, baseSql);

        final String queryAlias = "PR";
        StringBuilder dataSql = new StringBuilder(baseSql);
        dataSql.append(" SELECT ").append(queryAlias).append(".*, \n");
        dataSql.append(" ").append(totalCount).append(" AS TotalCount \n");
        dataSql.append(" FROM ").append(finalCteName).append(" ").append(queryAlias).append("\n");

        appendSortClause(dataSql, params, sortOptions, queryAlias);

        if (!Boolean.TRUE.equals(params.getExportingData())) {
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                getSkipAndTakeRowQueryString(loadOptions, dataSql);
            } else {
                dataSql.append(" OFFSET ").append(skipRows).append(" ROWS ");
                if (takeRows > 0) {
                    dataSql.append("FETCH NEXT ").append(takeRows).append(" ROWS ONLY ");
                }
            }
        }

        NativeQuery<Object[]> dataQuery = session.createNativeQuery(dataSql.toString(), Object[].class);

        if (!Boolean.TRUE.equals(params.getExportingData())
                && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            dataQuery.setParameter("skipRows", skipRows);
            if (takeRows > 0) {
                dataQuery.setParameter("takeRows", takeRows);
            }
        }

        bindCommonParameters(dataQuery, qOptions, filterParams, params);

        long dataStart = System.currentTimeMillis();
        List<Object[]> dataRows = dataQuery.list();
        long dataMs = System.currentTimeMillis() - dataStart;
        logSlowSfeQuery(perfCte, "split-data", leanCountCte, totalCount, dataRows.size(), skipRows, takeRows,
                countMs + dataMs, "countMs=" + countMs + " dataMs=" + dataMs);
        return dataRows;
    }

    /**
     * Decides whether the deferred-join (late row lookup) data path can be used for this split
     * pagination query. It is eligible only when:
     * <ul>
     *   <li>the caller opted in via {@code deferredJoin(true)} and provided both the real PK column
     *       to inject ({@code deferredJoinPkColumn}) and the PK's default-order column
     *       ({@code deferredJoinKeyColumn});</li>
     *   <li>data is NOT being exported (exports stream the whole result set, there is no page);</li>
     *   <li>the lean count base CTE is actually in use — {@link #chooseCountBaseCte} returns the
     *       full base instead when the filter/criteria reference aggregation columns, and the lean
     *       CTE cannot be paged safely in that case;</li>
     *   <li>the effective ordering is the primary key alone (no custom sort, no tiebreakers). The
     *       lean count CTE only exposes the {@code dynamicKey} alias, so the page can only be
     *       ordered by the PK; any other ordering uses the regular split data query.</li>
     * </ul>
     */
    boolean isDeferredJoinEligible(PaginationQueryParams params, CteQueryResponseDTO chosenCountBase,
                                   List<Pair<String, String>> sortOptions) {
        if (!params.isDeferredJoin()) {
            return false;
        }
        if (Boolean.TRUE.equals(params.getExportingData())) {
            return false;
        }
        if (params.getCountBaseCte() == null || chosenCountBase != params.getCountBaseCte()) {
            return false;
        }
        if (isNullorEmpty(params.getDeferredJoinPkColumn()) || isNullorEmpty(params.getDeferredJoinKeyColumn())) {
            return false;
        }
        if (!isListNullOrEmpty(sortOptions)) {
            return false;
        }
        if (!params.getDeferredJoinKeyColumn().equals(params.getDefaultOrderByColumn())) {
            return false;
        }
        if (params.getTiebreakerOrderByColumn() != null) {
            return false;
        }
        return params.getTiebreakerOrderByColumns() == null || params.getTiebreakerOrderByColumns().isEmpty();
    }

    /**
     * Two-phase deferred-join data fetch. Phase 1 pages the primary keys using the lean count chain
     * (already assembled in {@code countWithSql}) ordered by the {@code dynamicKey} alias. Phase 2
     * re-runs the full base CTE — with its expensive aggregation joins — restricted via
     * {@code <pkColumn> IN ( :deferredPks )} to only the page's keys, so the aggregations are
     * evaluated for the page (~take rows) instead of the entire result set.
     */
    private List<Object[]> executeDeferredJoinDataQuery(PaginationQueryParams params, QueryOptionsDTO qOptions,
            Map<String, String> loadOptions, String filterString, Map<String, Object> filterParams,
            StringBuilder countWithSql, String countFinalCteName, long totalCount, long skipRows, long takeRows,
            Session session, String perfCte, boolean leanCountCte, long countMs) {

        final String queryAlias = "PR";
        final String dir = params.isOrderAscendingByDefault() ? "ASC" : "DESC";

        // Phase 1: page the keys off the lean chain.
        StringBuilder pageSql = new StringBuilder(countWithSql);
        pageSql.append(" SELECT ").append(queryAlias).append(".dynamicKey \n");
        pageSql.append(" FROM ").append(countFinalCteName).append(" ").append(queryAlias).append("\n");
        pageSql.append(" ORDER BY ").append(queryAlias).append(".dynamicKey ").append(dir).append("\n");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            getSkipAndTakeRowQueryString(loadOptions, pageSql);
        } else {
            pageSql.append(" OFFSET ").append(skipRows).append(" ROWS ");
            if (takeRows > 0) {
                pageSql.append("FETCH NEXT ").append(takeRows).append(" ROWS ONLY ");
            }
        }

        // Single-column SELECT — Hibernate 6 returns the raw column value (e.g. BigDecimal),
        // not an Object[] wrapper. Type the query as Object to avoid ClassCastException.
        NativeQuery<Object> pageQuery = session.createNativeQuery(pageSql.toString(), Object.class);
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            pageQuery.setParameter("skipRows", skipRows);
            if (takeRows > 0) {
                pageQuery.setParameter("takeRows", takeRows);
            }
        }
        bindCommonParameters(pageQuery, qOptions, filterParams, params);

        long phase1Start = System.currentTimeMillis();
        List<Object> pageRows = pageQuery.list();
        long phase1Ms = System.currentTimeMillis() - phase1Start;
        List<Object> pagedPks = new ArrayList<>(pageRows.size());
        for (Object pk : pageRows) {
            if (pk != null) {
                pagedPks.add(pk);
            }
        }
        if (pagedPks.isEmpty()) {
            logSlowSfeQuery(perfCte, "deferred-join(empty-page)", leanCountCte, totalCount, 0, skipRows, takeRows,
                    countMs + phase1Ms, "countMs=" + countMs + " pkPageMs=" + phase1Ms);
            return new ArrayList<>();
        }

        // Phase 2: full rows for only the paged keys; aggregation joins touch ~take rows.
        StringBuilder dataBaseSql = new StringBuilder(2048);
        String dataFinalCteName = buildBaseWithChain(params, params.getBaseCte(), qOptions, filterString,
                dataBaseSql, params.getDeferredJoinPkColumn());

        StringBuilder dataSql = new StringBuilder(dataBaseSql);
        dataSql.append(" SELECT ").append(queryAlias).append(".*, \n");
        dataSql.append(" ").append(totalCount).append(" AS TotalCount \n");
        dataSql.append(" FROM ").append(dataFinalCteName).append(" ").append(queryAlias).append("\n");
        // Re-apply the page ordering — an IN (...) restriction does not preserve row order.
        dataSql.append(" ORDER BY ").append(queryAlias).append(".dynamicKey ").append(dir).append("\n");

        NativeQuery<Object[]> dataQuery = session.createNativeQuery(dataSql.toString(), Object[].class);
        bindCommonParameters(dataQuery, qOptions, filterParams, params);
        dataQuery.setParameterList("deferredPks", pagedPks);

        long phase2Start = System.currentTimeMillis();
        List<Object[]> dataRows = dataQuery.list();
        long phase2Ms = System.currentTimeMillis() - phase2Start;
        logSlowSfeQuery(perfCte, "deferred-join", leanCountCte, totalCount, dataRows.size(), skipRows, takeRows,
                countMs + phase1Ms + phase2Ms,
                "countMs=" + countMs + " pkPageMs=" + phase1Ms + " rowFetchMs=" + phase2Ms + " pagedPks=" + pagedPks.size());
        return dataRows;
    }

    /**
     * SFE-PERF: emit ONE consolidated timing breakdown for a split-count pagination query, but only
     * when it ran slower than {@link #SFE_PERF_SLOW_THRESHOLD_MS}. Logged at DEBUG with the
     * "SFE-PERF SLOW" marker — enable DEBUG for {@code com.tiptech.tipqadatamodel.dao} (Qarbon) to
     * capture it. Silent for normal fast queries. The {@code breakdown} string carries the per-stage
     * millis (count / pk-page / row-fetch or count / data) so a slow request reveals exactly which
     * stage dominated.
     */
    private void logSlowSfeQuery(String cte, String path, boolean leanCountCte, long totalCount, int rows,
                                 long skipRows, long takeRows, long totalMs, String breakdown) {
        if (totalMs >= SFE_PERF_SLOW_THRESHOLD_MS) {
            logger.debug("SFE-PERF SLOW cte={} path={} totalMs={} [{}] countCte={} totalCount={} rows={} skip={} take={}",
                    cte, path, totalMs, breakdown, leanCountCte ? "lean" : "full", totalCount, rows, skipRows, takeRows);
        }
    }

    private String buildBaseWithChain(PaginationQueryParams params, CteQueryResponseDTO baseCte,
                                      QueryOptionsDTO qOptions, String filterString, StringBuilder sql) {
        return buildBaseWithChain(params, baseCte, qOptions, filterString, sql, null);
    }

    /**
     * Builds the {@code WITH <baseCte> ... } chain for a split pagination query.
     *
     * <p>When {@code deferredJoinPkColumn} is non-null, an extra
     * {@code AND <deferredJoinPkColumn> IN ( :deferredPks )} predicate is injected inside the base
     * CTE body (alongside the criteria/filter conditions, before the closing paren). This is the
     * "deferred join" / late-row-lookup step: the base CTE — including its expensive aggregation
     * LEFT JOINs — is evaluated for ONLY the page's pre-selected primary keys instead of the whole
     * result set. Because the PK column is the real (indexed) column rather than the SELECT-list
     * alias, the optimizer can restrict the driving table before performing the aggregation joins.
     */
    private String buildBaseWithChain(PaginationQueryParams params, CteQueryResponseDTO baseCte,
                                      QueryOptionsDTO qOptions, String filterString, StringBuilder sql,
                                      String deferredJoinPkColumn) {
        sql.append("WITH \n");
        sql.append(baseCte.getQueryString()).append(" \n");

        if (qOptions != null && qOptions.getCriteria() != null && !params.isSkipQoptionsCriteria()) {
            for (String crit : qOptions.getCriteria()) {
                sql.append(crit);
                sql.append("\n");
            }
        }

        if (!isNullorEmpty(filterString)) {
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }

        if (!isNullorEmpty(deferredJoinPkColumn)) {
            sql.append(" AND ").append(deferredJoinPkColumn).append(" IN ( :deferredPks ) \n");
        }

        sql.append(")");

        String finalCteName = baseCte.getCteName();
        if (params.getExportRestrictionConfig() != null) {
            String wrappedCteName = finalCteName;
            finalCteName = "exportUnrestrictedCte";
            appendExportRestrictionSql(params, sql, finalCteName, wrappedCteName);
        }

        if (params.getAdditionalFilterApplier() != null) {
            final String newCteName = "additionalFilteringCte";
            sql.append(params.getAdditionalFilterApplier().apply(finalCteName, newCteName));
            finalCteName = newCteName;
        }
        return finalCteName;
    }

    /**
     * Picks which base CTE to use for the count half of a split pagination query. Returns
     * {@code params.getCountBaseCte()} when set AND the assembled criteria/filter/saved-query
     * joins do not reference any of {@code params.getCountBaseCteUnsafeFor()} substrings.
     * Falls back to {@code params.getBaseCte()} otherwise. Substring matching is intentionally
     * naive — callers pass aliases like {@code "SN_TRANS_CURR."} that are unique enough to
     * appear only in references to the joins they want to skip.
     */
    CteQueryResponseDTO chooseCountBaseCte(PaginationQueryParams params, QueryOptionsDTO qOptions,
                                           String filterString) {
        CteQueryResponseDTO countCte = params.getCountBaseCte();
        if (countCte == null) {
            return params.getBaseCte();
        }
        List<String> unsafeFor = params.getCountBaseCteUnsafeFor();
        if (unsafeFor != null && !unsafeFor.isEmpty()) {
            StringBuilder scan = new StringBuilder();
            if (filterString != null) {
                scan.append(filterString);
            }
            if (qOptions != null) {
                if (qOptions.getCriteria() != null) {
                    for (String crit : qOptions.getCriteria()) {
                        scan.append(crit);
                    }
                }
                if (qOptions.getJoins() != null) {
                    for (String join : qOptions.getJoins()) {
                        scan.append(join);
                    }
                }
            }
            String haystack = scan.toString();
            for (String needle : unsafeFor) {
                if (needle != null && !needle.isEmpty() && haystack.contains(needle)) {
                    return params.getBaseCte();
                }
            }
        }
        return countCte;
    }

    private void bindCommonParameters(NativeQuery<?> query, QueryOptionsDTO qOptions,
                                      Map<String, Object> filterParams, PaginationQueryParams params) {
        if (qOptions != null && qOptions.getLists() != null) {
            Map<String, List> vars = qOptions.getLists();
            for (var entry : vars.entrySet()) {
                query.setParameterList(entry.getKey(), entry.getValue());
            }
        }

        if (qOptions != null && qOptions.getDates() != null) {
            Map<String, Date> dates = qOptions.getDates();
            for (var entry : dates.entrySet()) {
                query.setParameter(entry.getKey(), entry.getValue());
            }
        }
        for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }

        if (params.getQueryParametersSetter() != null) {
            // QueryParametersSetter is typed for the data query (Object[]). The wildcard signature
            // accepts the count query (Number) too; that path never sets QueryParametersSetter.
            @SuppressWarnings("unchecked")
            NativeQuery<Object[]> dataQuery = (NativeQuery<Object[]>) query;
            params.getQueryParametersSetter().accept(dataQuery);
        }
    }

    public void appendExportRestrictionSql(PaginationQueryParams params, StringBuilder sql, String finalCteName) {
        appendExportRestrictionSql(params, sql, finalCteName, params.getBaseCte().getCteName());
    }

    /**
     * Emits the export-restriction CTE chain that wraps {@code wrappedCteName} into
     * {@code finalCteName}. The split-count path needs to wrap the count-specific CTE
     * (e.g. {@code baseSfeWoListCountCte}) rather than the data CTE that {@code params.getBaseCte()}
     * returns; pass the actual CTE name that was emitted into the current WITH chain.
     */
    public void appendExportRestrictionSql(PaginationQueryParams params, StringBuilder sql, String finalCteName,
                                           String wrappedCteName) {
        String pnSourceTable = params.getExportRestrictionConfig().getPnSourceTable();
        String pnColumn = params.getExportRestrictionConfig().getPnColumn();
        boolean useOrigBu = params.getExportRestrictionConfig().isUseOrigBu();

        CteQueryResponseDTO countryCodesByLoginIdCte = getCountryCodeByLoginIdCTE("CountryCodesByLoginId", getNolockString());
        CteQueryResponseDTO businessUnitsCte = getBusinessUnitsCTE("BusinessUnits", getNolockString());
        CteQueryResponseDTO itemMasterInfoCte = getItemMastersCTE("ItemMasterInfo", getNolockString(),
                pnSourceTable, pnColumn, useOrigBu, businessUnitsCte.getCteName());
        CteQueryResponseDTO exportLicenseCte = getExportLicensesCTE("ExportLicenses", getNolockString(),
                getCurrentDateSQLFunction(), businessUnitsCte.getCteName());
        CteQueryResponseDTO exportControlActiveCte = getExportControlActiveCTE("ExportControlActive", getNolockString());
        CteQueryResponseDTO securityGroupCte = getSecurityGroupInfoCTE("SecurityGroupInfo", getNolockString());

        sql.append(", \n")
                .append(countryCodesByLoginIdCte.getQueryString()).append(", \n")
                .append(businessUnitsCte.getQueryString()).append(", \n")
                .append(itemMasterInfoCte.getQueryString()).append(", \n")
                .append(exportLicenseCte.getQueryString()).append(", \n")
                .append(exportControlActiveCte.getQueryString()).append(", \n")
                .append(securityGroupCte.getQueryString()).append(", \n")
                .append(finalCteName)
                .append(" AS ( \n")
                .append("   SELECT baseRecord.* \n")
                .append("   FROM ").append(wrappedCteName).append(" baseRecord").append(getNolockString())
                .append("   LEFT JOIN ").append(itemMasterInfoCte.getCteName()).append(" IMI").append(getNolockString())
                .append("   ON (baseRecord.").append(pnColumn).append(" = IMI.PART_NUMBER) \n")
                .append("   CROSS JOIN ").append(exportControlActiveCte.getCteName()).append(" ECA")
                .append(getNolockString())
                .append("   WHERE 1 = 1 \n")
                // apply export control and proprietary logic
                .append("   AND ")
                .append(exportLicenseDAO.filterExportUnrestrictedQueryString(getNolockString(), "IMI",
                        exportControlActiveCte.getCteName(), securityGroupCte.getCteName(),
                        countryCodesByLoginIdCte.getCteName(), exportLicenseCte.getCteName()))
                .append("\n");
    }

    public void appendSortClause(StringBuilder sql, PaginationQueryParams params, List<Pair<String, String>> sortOptions, String queryAlias) {
        if (isListNullOrEmpty(sortOptions)) {
            sql.append("ORDER BY ").append(queryAlias).append(".").append(params.getDefaultOrderByColumn());
            if (params.isOrderAscendingByDefault()) {
                sql.append(" ASC");
            } else {
                sql.append(" DESC");
            }
            appendTiebreakerColumns(sql, params, queryAlias);
            return;
        }
        StringBuilder sortQueryString = new StringBuilder();
        for (int i = 0; i < sortOptions.size(); i++) {
            String sortSelector = sortOptions.get(i).getLeft();
            String sortOrder = sortOptions.get(i).getRight();
            Map<String, String> columnInfo = params.getColumnMapping().get(sortSelector);
            if (columnInfo == null) {
                columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
            }
            if (columnInfo == null) {
                sortQueryString.append(i == 0 ? "ORDER BY " : ", ");
                // #sortSelector will be replaced by the sortClauseModifier function
                sortQueryString.append("#").append(sortSelector).append(" ").append(sortOrder).append("\n");
            } else {
                sortQueryString.append(getSortQueryString(columnInfo, sortOrder, queryAlias, i == 0)).append("\n");
            }
        }
        if (params.getSortClauseModifier() != null) {
            sql.append(params.getSortClauseModifier().apply(sortQueryString.toString()));
        } else {
            sql.append(sortQueryString);
        }
        appendTiebreakerColumns(sql, params, queryAlias);
    }

    private void appendTiebreakerColumns(StringBuilder sql, PaginationQueryParams params, String queryAlias) {
        if (params.getTiebreakerOrderByColumns() != null && !params.getTiebreakerOrderByColumns().isEmpty()) {
            for (String col : params.getTiebreakerOrderByColumns()) {
                sql.append(", ").append(queryAlias).append(".").append(col).append(" ASC");
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append(" NULLS FIRST");
                }
                sql.append("\n");
            }
        } else if (params.getTiebreakerOrderByColumn() != null) {
            sql.append(", ").append(queryAlias).append(".").append(params.getTiebreakerOrderByColumn()).append(" ASC\n");
        }
    }

    public String getAliasForJoinedTable(List<String> joins, String tableName) {
        String joinString = joins.stream().filter(join -> join.contains(tableName)).findFirst().orElse("");
        Pattern pattern = Pattern.compile("JOIN\\s+\\w+\\s+(\\w+)");
        Matcher matcher = pattern.matcher(joinString);
        if (matcher.find()) {
            return matcher.group(1);
        } else {
            throw new IllegalArgumentException("Invalid join string for " + tableName);
        }
    }

    //Methods were removed after refactoring for TFS-2377988 , These are in use in AuditDAO.java, adding them back to resolve compilation error
    public static CteQueryResponseDTO getManageBySiteCodeCTE(String cteName, String lockString, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" " + cteName + " AS (\n" +
                    "    SELECT TOP 1 ACTIVATE_SUPPLIER_BY_SITE_CODE AS manageBySiteCode\n" +
                    "    FROM G_BUSINESS_UNIT " + lockString + " \n" +
                    "    WHERE BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " "+ lockString + ")\n" +
                    "    ORDER BY BUSINESS_UNIT_REV DESC\n" +
                    ")");
        } else {
            sql.append(" " + cteName + " AS (\n" +
                    "    SELECT ACTIVATE_SUPPLIER_BY_SITE_CODE AS manageBySiteCode\n" +
                    "    FROM G_BUSINESS_UNIT " + lockString + " \n" +
                    "    WHERE BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + ")\n" +
                    "    AND ROWNUM = 1\n"+
                    "    ORDER BY BUSINESS_UNIT_REV DESC\n" +
                    ")");
        }
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    // Check if the supplier is restricted
    public static CteQueryResponseDTO getRestrictSupplierCTE(String cteName, String lockString, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT RESTRICT_SUPPLIER AS restrictSupplier\n" +
                "    FROM AC_IDS_BUM "+lockString+"\n" +
                "    WHERE LOGINID = :loginId \n" +
                "    AND BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + ")\n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    // Retrieve supplier site codes for the logged-in user
    public static CteQueryResponseDTO getSupplierSiteCodesCTE(String cteName, String lockString, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT SUPPLIER_NUMBER, SITE_CODE\n" +
                "    FROM AC_ID_SUPPLIER_REL "+lockString+"\n" +
                "    WHERE LOGINID = :loginId \n" +
                "    AND BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + ")\n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    public ParameterizedFilter getFilterStringWithParameters(String filterOption, Map<String, Map<String,String>> columnMapping) {
        try {
            JsonNode rootNode = objectMapper.readTree(filterOption);
            Map<String, Object> filterParameters = new HashMap<>();

            String filterString = parseFilterOptionsToSqlString(rootNode, columnMapping, filterParameters);
            return new ParameterizedFilter(filterString, filterParameters);
        } catch (IOException e) {
            logger.error("Error parsing filter options", e);
            return new ParameterizedFilter("", new HashMap<>());
        }
    }

    private String registerBoundFilterParameter(String value, String operator, Map<String, Object> filterParameters) {
        String paramName = "filterParam" + filterParameters.size();
        String paramValue;
        switch (operator.toLowerCase()) {
            case "contains":
                paramValue = "%" + value + "%";
                break;
            case "startswith":
                paramValue = value + "%";
                break;
            case "endswith":
                paramValue = "%" + value;
                break;
            default:
                paramValue = value;
                break;
        }
        filterParameters.put(paramName, paramValue);
        return paramName;
    }

    private String buildParameterizedColumnFilter(String columnName, String operator, String paramName) {
        if ("=".equals(operator)) {
            return "LOWER(" + columnName + ") = LOWER(:" + paramName + ")";
        } else {
            return "LOWER(" + columnName + ") LIKE LOWER(:" + paramName + ")";
        }
    }

    /**
     * Extract all unique column names from loadOptions (both filter and sort)
     * @param loadOptions Map containing filter and sort options from client
     * @return Set of all unique column names used in filtering and sorting
     */
    public Set<String> extractAllColumnsFromLoadOptions(Map<String, String> loadOptions) {
        Set<String> allColumns = new HashSet<>();

        if (loadOptions != null) {
            // Extract from filter
            if (loadOptions.containsKey("filter")) {
                Set<String> filterColumns = extractColumnsFromFilter(loadOptions.get("filter"));
                allColumns.addAll(filterColumns);
            }

            // Extract from sort
            if (loadOptions.containsKey("sort")) {
                Set<String> sortColumns = extractColumnsFromSort(loadOptions.get("sort"));
                allColumns.addAll(sortColumns);
            }
        }

        return allColumns;
    }

    /**
     * Extract column names from filter JSON recursively
     * @param filterOption JSON filter string from DevExtreme
     * @return Set of column names used in filtering
     */
    public Set<String> extractColumnsFromFilter(String filterOption) {
        Set<String> columns = new HashSet<>();
        if (isNullorEmpty(filterOption)) {
            return columns;
        }
        try {
            JsonNode rootNode = objectMapper.readTree(filterOption);
            extractColumnsFromFilterNode(rootNode, columns);
        } catch (IOException e) {
            logger.error("Error parsing filter JSON for column extraction: " + e.getMessage(), e);
        }
        return columns;
    }

    /**
     * Recursively extract column names from filter JsonNode
     * @param filterNode Current JSON node to process
     * @param columns Set to accumulate column names
     */
    private void extractColumnsFromFilterNode(JsonNode filterNode, Set<String> columns) {
        if (filterNode == null || filterNode.isNull()) {
            return;
        }

        // Check if this is a comparison filter: ["columnName", "operator", "value"]
        if (filterNode.isArray() && filterNode.size() == 3 && filterNode.get(1).isTextual()
                && isComparisonOperator(filterNode.get(1).asText())) {
            String columnName = filterNode.get(0).asText();
            columns.add(columnName);
        } else if (filterNode.isArray()) {
            // Recursively process nested arrays
            for (JsonNode element : filterNode) {
                if (element.isArray()) {
                    extractColumnsFromFilterNode(element, columns);
                }
                // Skip logical operators (and/or) - they are TextNode but not column names
            }
        }
    }

    /**
     * Extract column names from sort JSON
     * @param sortOption JSON sort string from DevExtreme
     * @return Set of column names used in sorting
     */
    public Set<String> extractColumnsFromSort(String sortOption) {
        Set<String> columns = new HashSet<>();
        if (isNullorEmpty(sortOption)) {
            return columns;
        }
        try {
            JsonNode rootNode = objectMapper.readTree(sortOption);
            if (rootNode.isArray()) {
                for (JsonNode sortItem : rootNode) {
                    if (sortItem.has("selector")) {
                        String columnName = sortItem.get("selector").asText();
                        columns.add(columnName);
                    }
                }
            }
        } catch (IOException e) {
            logger.error("Error parsing sort JSON for column extraction: " + e.getMessage(), e);
        }
        return columns;
    }
}
