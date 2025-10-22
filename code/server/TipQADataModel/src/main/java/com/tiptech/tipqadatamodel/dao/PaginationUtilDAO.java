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
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "paginationUtilDAO")
@Transactional
public class PaginationUtilDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(UtilDAO.class);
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
                "    WHERE PART_NUMBER IN (SELECT " + pnColumnName + " FROM " + tableName + " " + lockString + " ");
        if (useOrigBu) {
            sql.append("        WHERE ORIG_BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + "))\n");
        } else {
            sql.append("        WHERE BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + "))\n");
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
            sql.append(" " + cteName + " AS (\n" +
                    "    SELECT CASE WHEN ACTIVATE_EXPORT_CONTROL='T' THEN 1 ELSE 0 END ACTIVATE_EXPORT_CONTROL\n" +
                    "    FROM G_SETUP " + lockString + "\n" +
                    "    WHERE ROWNUM = 1\n"+
                    "    ORDER BY GSETUP_SN DESC\n" +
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
    public String parseFilterOptionsToSqlString(JsonNode filterOptions, Map<String, Map<String,String>> columnMapping) {
        return parseFilterOptionsToSqlString( filterOptions,  columnMapping,  false);
    }

    public String parseFilterOptionsToSqlString(JsonNode filterOptions, Map<String, Map<String,String>> columnMapping, boolean shouldSkipDateConversion) {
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
            String filterValue = getFilterValue(operator, filterOptions.get(2), skipDateConversion);
            if ("contains".equals(operator) || operator.equals("startswith") || operator.equals("endswith")) {
                baseResultInfo.append("LOWER(").append(dbColumnInfo).append(") ").append("LIKE")
                        .append(" LOWER(").append(filterValue).append(") ");
            } else if ("notcontains".equals(operator)) {
                baseResultInfo.append("LOWER(").append(dbColumnInfo).append(") ").append("NOT LIKE")
                        .append(" LOWER(").append(filterValue).append(") ");
            } else {
                if ("'null'".equals(filterValue)) {
                    filterValue = "NULL";
                    operator = "=".equals(operator) ? "IS" : "<>".equals(operator) ? "IS NOT" : operator;
                }
                baseResultInfo.append(dbColumnInfo + " " + operator + " " + filterValue);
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
                filterString.append("(").append(parseFilterOptionsToSqlString(element, columnMapping, shouldSkipDateConversion)).append(")");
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

    private String getFilterValue(String operator, JsonNode filterValueNode, boolean skipDateConversion) {
        String filterValue = "";
        // Handle numbers and strings
        if (filterValueNode.isNumber()) {
            if ("contains".equals(operator)) {
                filterValue = "'%" + filterValueNode.asText() + "%'";
            } else {
                filterValue = filterValueNode.asText();
            }
        } else if (filterValueNode.isBoolean()) {
            filterValue = filterValueNode.asBoolean() ? "'T'" : "'F'";
        } else if (dateUtils.isValidDate(filterValueNode.asText())) {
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
            String userInput = filterValueNode.asText();
            if ("contains".equals(operator) || "notcontains".equals(operator)) {
                filterValue = "'%" + userInput + "%'";
            } else if ("startswith".equals(operator)) {
                filterValue = "'" + userInput + "%'";
            } else if ("endswith".equals(operator)) {
                filterValue = "'%" + userInput + "'";
            } else {
                filterValue = "'" + userInput + "'";
            }
        }
        return filterValue;
    }

    // Thread-local storage for parameter binding filter parameters to ensure thread safety
    private static final ThreadLocal<Map<String, Object>> parameterBindingFilterParameters = ThreadLocal.withInitial(HashMap::new);
    private static final ThreadLocal<Integer> parameterBindingCounter = ThreadLocal.withInitial(() -> 0);
    
    /**
     * Gets filter parameters collected during parameter binding query building
     */
    public Map<String, Object> getParameterBindingFilterParameters() {
        return new HashMap<>(parameterBindingFilterParameters.get());
    }
    
    /**
     * Clears parameter binding filter parameters for the current thread
     */
    public void clearParameterBindingFilterParameters() {
        parameterBindingFilterParameters.get().clear();
        parameterBindingCounter.set(0);
    }

    /**
     * Parameter binding version of getFilterValue to handle special characters like { }
     */
    private String getFilterValueWithParameterBinding(String operator, JsonNode filterValueNode, boolean skipDateConversion) {
        String filterValue = "";
        String paramName = "filterParam" + parameterBindingCounter.get();
        parameterBindingCounter.set(parameterBindingCounter.get() + 1);
        
        // Handle numbers and strings
        if (filterValueNode.isNumber()) {
            if ("contains".equals(operator)) {
                parameterBindingFilterParameters.get().put(paramName, "%" + filterValueNode.asText() + "%");
                filterValue = ":" + paramName;
            } else {
                filterValue = filterValueNode.asText();
            }
        } else if (filterValueNode.isBoolean()) {
            filterValue = filterValueNode.asBoolean() ? "'T'" : "'F'";
        } else if (dateUtils.isValidDate(filterValueNode.asText())) {
            // Handle date values - dates are already validated so no escaping needed
            String value = normalizeDateString(filterValueNode.asText(), skipDateConversion);
            filterValue = isMSSQLDatabase() ? "'" + value + "'" :
                    "TO_DATE('" +  value + "', 'YYYY-MM-DD HH24:MI:SS')";
        } else {
            // Use parameter binding for user input to prevent Hibernate brace interpretation
            String userInput = filterValueNode.asText();
            if ("contains".equals(operator) || "notcontains".equals(operator)) {
                parameterBindingFilterParameters.get().put(paramName, "%" + userInput + "%");
            } else if ("startswith".equals(operator)) {
                parameterBindingFilterParameters.get().put(paramName, userInput + "%");
            } else if ("endswith".equals(operator)) {
                parameterBindingFilterParameters.get().put(paramName, "%" + userInput);
            } else {
                parameterBindingFilterParameters.get().put(paramName, userInput);
            }
            filterValue = ":" + paramName;
        }
        return filterValue;
    }

    /**
     * Parameter binding version of parseFilterOptionsToSqlString
     */
    public String parseFilterOptionsToSqlStringWithParameterBinding(JsonNode filterOptions, Map<String, Map<String,String>> columnMapping) {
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
            boolean skipDateConversion = mappedColumn != null && "true".equals(mappedColumn.get("skipDateConversion"));
            String filterValue = getFilterValueWithParameterBinding(operator, filterOptions.get(2), skipDateConversion);
            if ("contains".equals(operator) || operator.equals("startswith") || operator.equals("endswith")) {
                baseResultInfo.append("LOWER(").append(dbColumnInfo).append(") ").append("LIKE")
                        .append(" LOWER(").append(filterValue).append(") ");
            } else if ("notcontains".equals(operator)) {
                baseResultInfo.append("LOWER(").append(dbColumnInfo).append(") ").append("NOT LIKE")
                        .append(" LOWER(").append(filterValue).append(") ");
            } else {
                if ("'null'".equals(filterValue)) {
                    filterValue = "NULL";
                    operator = "=".equals(operator) ? "IS" : "<>".equals(operator) ? "IS NOT" : operator;
                }
                baseResultInfo.append(dbColumnInfo + " " + operator + " " + filterValue);
            }

            return baseResultInfo.toString();
        }
        StringBuilder filterString = new StringBuilder();
        filterOptions = removeNullFromFilterOption(filterOptions);
        for (int i = 0; i < filterOptions.size(); i++) {
            JsonNode element = filterOptions.get(i);

            if (element.isTextual() && isLogicalOperator(element.asText())) {
                // Logical operator (and/or)
                filterString.append(" ").append(element.asText().toUpperCase()).append(" ");
            } else if (element.isArray()) {
                // Recursively handle nested arrays
                filterString.append("(").append(parseFilterOptionsToSqlStringWithParameterBinding(element, columnMapping)).append(")");
            }
        }

        return filterString.toString();
    }

    /**
     * Parameter binding version of getFilterString with module-specific handling
     * @param filterOption JSON filter string from DevExtreme
     * @param columnMapping Column mapping configuration
     * @return Generated SQL filter string
     */
    public String getFilterStringWithParameterBinding(String filterOption, Map<String, Map<String,String>> columnMapping) {
        String filterString = "";
        try {
            JsonNode rootNode = objectMapper.readTree(filterOption);
            filterString = parseFilterOptionsToSqlStringWithParameterBinding(rootNode, columnMapping);
        } catch (IOException e) {
            e.printStackTrace();
        }
        return filterString;
    }

    /**
     * Handle GT Process module-specific complex fields like inspStatus and procedureCodeToDisplay
     * @param filterOption JSON filter string from DevExtreme
     * @return SQL filter string if handled, null if should use standard processing
     */
    public String handleGtProcessSpecialFields(String filterOption) {
        try {
            JsonNode rootNode = objectMapper.readTree(filterOption);
            // Only handle simple special field filters, let complex filters use standard processing
            if (rootNode.isArray() && rootNode.size() == 3) {
                String fieldName = rootNode.get(0).asText();
                if ("inspStatus".equals(fieldName)) {
                    return generateInspStatusFilter(rootNode);
                } else if ("procedureCodeToDisplay".equals(fieldName)) {
                    return generateProcedureCodeFilter(rootNode);
                }
            }
            // For complex filters, return null so standard processing handles all fields
            return null;
        } catch (Exception e) {
            logger.error("Error handling GT Process special fields: " + e.getMessage(), e);
            return null; // Use standard processing
        }
    }

    /**
     * Check if the filter JSON contains filtering for a specific special field
     */
    private boolean isSpecialFieldFilter(JsonNode node, String fieldName) {
        if (node.isArray() && node.size() >= 3) {
            // Simple filter: ["fieldName", "contains", "value"]
            String nodeFieldName = node.get(0).asText();
            return fieldName.equals(nodeFieldName);
        } else if (node.isArray() && node.size() > 0) {
            // Complex filter with AND/OR operations
            for (JsonNode child : node) {
                if (isSpecialFieldFilter(child, fieldName)) {
                    return true;
                }
            }
        }
        return false;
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
    private String generateProcedureCodeFilter(JsonNode filterNode) {
        if (filterNode.isArray() && filterNode.size() >= 3) {
            String fieldName = filterNode.get(0).asText();
            String operator = filterNode.get(1).asText();
            String value = filterNode.get(2).asText();

            if ("procedureCodeToDisplay".equals(fieldName)) {
                logger.info("Processing procedureCodeToDisplay filter with value: " + value);
                
                // Use parameter binding to avoid Hibernate brace interpretation issues
                String paramName1 = addParameterToCurrentThread(value, operator);
                String paramName2 = addParameterToCurrentThread(value, operator);
                
                // Generate parameter-based filter conditions
                String pmCommRefFilter = generateParameterBasedLikeFilter("GT_PREVENT_MAINTENANCE.COMM_REF_NUM", operator, paramName1);
                String calCommRefFilter = generateParameterBasedLikeFilter("GT_MASTER.COMM_REF_NUM", operator, paramName2);
                
                // Return OR condition to search both fields
                return "(" + pmCommRefFilter + " OR " + calCommRefFilter + ")";
            }
        }
        return null;
    }

    /**
     * Add parameter to ThreadLocal storage and return parameter name
     */
    private String addParameterToCurrentThread(String value, String operator) {
        Map<String, Object> parameters = parameterBindingFilterParameters.get();
        Integer counter = parameterBindingCounter.get();
        
        String paramName = "param" + (counter + 1);
        parameterBindingCounter.set(counter + 1);
        
        // Format value based on operator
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
        
        parameters.put(paramName, paramValue);
        return paramName;
    }

    /**
     * Generate parameter-based LIKE filter
     */
    private String generateParameterBasedLikeFilter(String columnName, String operator, String paramName) {
        switch (operator.toLowerCase()) {
            case "=":
                return "LOWER(" + columnName + ") = LOWER(:" + paramName + ")";
            default:
                return "LOWER(" + columnName + ") LIKE LOWER(:" + paramName + ")";
        }
    }

    /**
     * Generate LIKE filter for a specific column (simple version without parameter binding for special cases)
     * Note: This is safe because the columnName is hardcoded and value is properly escaped
     */
    private String generateSimpleLikeFilter(String columnName, String operator, String value) {
        // Escape single quotes and Hibernate brace characters to prevent SQL injection and parsing errors
        String escapedValue = value.replace("'", "''")
                                   .replace("{", "\\{")
                                   .replace("}", "\\}");
        
        switch (operator.toLowerCase()) {
            case "contains":
                return "LOWER(" + columnName + ") LIKE LOWER('%" + escapedValue + "%')";
            case "startswith":
                return "LOWER(" + columnName + ") LIKE LOWER('" + escapedValue + "%')";
            case "endswith":
                return "LOWER(" + columnName + ") LIKE LOWER('%" + escapedValue + "')";
            case "=":
                return "LOWER(" + columnName + ") = LOWER('" + escapedValue + "')";
            default:
                return "LOWER(" + columnName + ") LIKE LOWER('%" + escapedValue + "%')";
        }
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

    public String getFilterString(String filterOption, Map<String, Map<String,String>> columnMapping) {
        String filterString = "";
        try {
            JsonNode rootNode = objectMapper.readTree(filterOption);
            filterString = parseFilterOptionsToSqlString(rootNode, columnMapping);
        } catch (IOException e) {
            e.printStackTrace();
        }
        return filterString;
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
        sql.append(" FROM " + finalResultCte + " " + aliasName + getNolockString());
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
        QueryOptionsDTO qOptions = params.getqOptions();
        if (qOptions != null && qOptions.getSelects() != null) {
            updateEnumWithCustomFields(qOptions.getSelects());
        }

        Map<String, String> loadOptions = params.getLoadOptions();
        String filterString = "";
        if (loadOptions != null && loadOptions.containsKey("filter")) {
            filterString = getFilterString(loadOptions.get("filter"), params.getColumnMapping());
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
            getSkipAndTakeRowQueryString(loadOptions, sql);
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery<Object[]> query = session.createNativeQuery(sql.toString(), Object[].class);

        if (!Boolean.TRUE.equals(params.getExportingData())) {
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

        if (params.getQueryParametersSetter() != null) {
            params.getQueryParametersSetter().accept(query);
        }

        return  query.list();
    }

    public void appendExportRestrictionSql(PaginationQueryParams params, StringBuilder sql, String finalCteName) {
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
                .append("   FROM ").append(params.getBaseCte().getCteName()).append(" baseRecord").append(getNolockString())
                .append("   LEFT JOIN ").append(itemMasterInfoCte.getCteName()).append(" IMI").append(getNolockString())
                .append("   ON (baseRecord.").append(pnColumn).append(" = IMI.PART_NUMBER) \n")
                .append("   CROSS APPLY ").append(exportControlActiveCte.getCteName()).append(" ECA").append(getNolockString())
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
            sql.append("ORDER BY ").append(queryAlias).append(".").append(params.getDefaultOrderByColumn()).append(" DESC");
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
            Map<String, Object> parameters = new HashMap<>();
            int[] paramCounter = {0};

            String filterString = parseFilterOptionsWithParameters(rootNode, columnMapping, parameters, paramCounter);
            return new ParameterizedFilter(filterString, parameters);
        } catch (IOException e) {
            logger.error("Error parsing filter options", e);
            return new ParameterizedFilter("", new HashMap<>());
        }
    }

    /**
     * Handle GT Process special fields returning ParameterizedFilter.
     * Returns both the SQL filter string and parameter bindings for special fields like
     * inspStatus and procedureCodeToDisplay.
     *
     * @param filterOption JSON filter string from DevExtreme
     * @return ParameterizedFilter containing filter string and parameter bindings, or null if not a special field
     */
    public ParameterizedFilter handleGtProcessSpecialFieldsWithParams(String filterOption) {
        try {
            JsonNode rootNode = objectMapper.readTree(filterOption);

            // Only handle simple special field filters (not complex filters with AND/OR)
            if (rootNode.isArray() && rootNode.size() == 3) {
                String fieldName = rootNode.get(0).asText();

                if ("inspStatus".equals(fieldName)) {
                    String filterString = generateInspStatusFilter(rootNode);
                    return new ParameterizedFilter(filterString, new HashMap<>());

                } else if ("procedureCodeToDisplay".equals(fieldName)) {
                    Map<String, Object> parameters = new HashMap<>();
                    int[] paramCounter = {0};
                    String filterString = generateProcedureCodeFilterWithParams(rootNode, parameters, paramCounter);
                    return new ParameterizedFilter(filterString, parameters);
                }
            }
            return null;

        } catch (Exception e) {
            logger.error("Error handling GT Process special fields: " + e.getMessage(), e);
            return null;
        }
    }

    private String parseFilterOptionsWithParameters(JsonNode filterOptions, Map<String, Map<String,String>> columnMapping,
                                                    Map<String, Object> parameters, int[] paramCounter) {
        if (filterOptions.isArray() && filterOptions.size() == 3 && filterOptions.get(1).isTextual()
                && isComparisonOperator(filterOptions.get(1).asText())) {
            StringBuilder dbColumnInfo = new StringBuilder();
            String columnName = filterOptions.get(0).asText();
            Map<String, String> mappedColumn = columnMapping.get(columnName);
            if (mappedColumn == null) {
                mappedColumn = DynamicColumnManager.getDynamicColumnProperties(columnName);
            }

            if (mappedColumn == null) {
                dbColumnInfo.append("#").append(columnName);
            } else {
                Pair<String, List<String>> filteringTableAndColumns = getTableAndColumnsNameForFiltering(mappedColumn);
                dbColumnInfo.append(getFilterConditionSqlString(filteringTableAndColumns.getLeft(), filteringTableAndColumns.getRight()));
            }

            StringBuilder baseResultInfo = new StringBuilder();
            String operator = filterOptions.get(1).asText();
            boolean skipDateConversion = mappedColumn != null && "true".equals(mappedColumn.get("skipDateConversion"));
            String filterValue = buildFilterValue(operator, filterOptions.get(2), skipDateConversion, parameters, paramCounter);

            if ("contains".equals(operator) || operator.equals("startswith") || operator.equals("endswith")) {
                baseResultInfo.append("LOWER(").append(dbColumnInfo).append(") ").append("LIKE")
                        .append(" LOWER(").append(filterValue).append(") ");
            } else if ("notcontains".equals(operator)) {
                baseResultInfo.append("LOWER(").append(dbColumnInfo).append(") ").append("NOT LIKE")
                        .append(" LOWER(").append(filterValue).append(") ");
            } else {
                if ("'null'".equals(filterValue)) {
                    filterValue = "NULL";
                    operator = "=".equals(operator) ? "IS" : "<>".equals(operator) ? "IS NOT" : operator;
                }
                baseResultInfo.append(dbColumnInfo + " " + operator + " " + filterValue);
            }

            return baseResultInfo.toString();
        }

        StringBuilder filterString = new StringBuilder();
        filterOptions = removeNullFromFilterOption(filterOptions);
        for (int i = 0; i < filterOptions.size(); i++) {
            JsonNode element = filterOptions.get(i);

            if (element.isTextual() && isLogicalOperator(element.asText())) {
                filterString.append(" ").append(element.asText().toUpperCase()).append(" ");
            } else if (element.isArray()) {
                filterString.append("(").append(parseFilterOptionsWithParameters(element, columnMapping, parameters, paramCounter)).append(")");
            }
        }

        return filterString.toString();
    }

    private String buildFilterValue(String operator, JsonNode filterValueNode, boolean skipDateConversion,
                                    Map<String, Object> parameters, int[] paramCounter) {
        String filterValue = "";

        if (filterValueNode.isNumber()) {
            if ("contains".equals(operator)) {
                String paramName = "filterParam" + paramCounter[0]++;
                parameters.put(paramName, "%" + filterValueNode.asText() + "%");
                filterValue = ":" + paramName;
            } else {
                filterValue = filterValueNode.asText();
            }
        } else if (filterValueNode.isBoolean()) {
            filterValue = filterValueNode.asBoolean() ? "'T'" : "'F'";
        } else if (dateUtils.isValidDate(filterValueNode.asText())) {
            Date date = dateUtils.parseToUserTimeZone(filterValueNode.asText());
            boolean isTimeDifferenceOneMinute = DateUtils.getDifferenceBetweenDatesInMinutes(DateUtils.removeTime(date), date) == 1;
            if ("<".equals(operator) && isTimeDifferenceOneMinute) {
                skipDateConversion = true;
            }
            String value = normalizeDateString(filterValueNode.asText(), skipDateConversion);
            filterValue = isMSSQLDatabase() ? "'" + value + "'" :
                    "TO_DATE('" +  value + "', 'YYYY-MM-DD HH24:MI:SS')";
        } else {
            String paramName = "filterParam" + paramCounter[0]++;
            String userInput = filterValueNode.asText();
            if ("contains".equals(operator) || "notcontains".equals(operator)) {
                parameters.put(paramName, "%" + userInput + "%");
            } else if ("startswith".equals(operator)) {
                parameters.put(paramName, userInput + "%");
            } else if ("endswith".equals(operator)) {
                parameters.put(paramName, "%" + userInput);
            } else {
                parameters.put(paramName, userInput);
            }
            filterValue = ":" + paramName;
        }
        return filterValue;
    }

    private String generateProcedureCodeFilterWithParams(JsonNode filterNode, Map<String, Object> parameters, int[] paramCounter) {
        if (filterNode.isArray() && filterNode.size() >= 3) {
            String fieldName = filterNode.get(0).asText();
            String operator = filterNode.get(1).asText();
            String value = filterNode.get(2).asText();

            if ("procedureCodeToDisplay".equals(fieldName)) {
                logger.info("Processing procedureCodeToDisplay filter with value: " + value);

                // Register two bound parameters (one for each column we're searching)
                String paramName1 = registerBoundFilterParameter(value, operator, parameters, paramCounter);
                String paramName2 = registerBoundFilterParameter(value, operator, parameters, paramCounter);

                // Generate parameterized filter conditions for both columns
                String pmCommRefFilter = buildParameterizedColumnFilter("GT_PREVENT_MAINTENANCE.COMM_REF_NUM", operator, paramName1);
                String calCommRefFilter = buildParameterizedColumnFilter("GT_MASTER.COMM_REF_NUM", operator, paramName2);

                // Return OR condition to search both fields
                return "(" + pmCommRefFilter + " OR " + calCommRefFilter + ")";
            }
        }
        return null;
    }

    private String registerBoundFilterParameter(String value, String operator, Map<String, Object> parameters, int[] paramCounter) {
        String paramName = "filterParam" + paramCounter[0]++;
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
        parameters.put(paramName, paramValue);
        return paramName;
    }

    private String buildParameterizedColumnFilter(String columnName, String operator, String paramName) {
        if ("=".equals(operator)) {
            return "LOWER(" + columnName + ") = LOWER(:" + paramName + ")";
        } else {
            return "LOWER(" + columnName + ") LIKE LOWER(:" + paramName + ")";
        }
    }
}