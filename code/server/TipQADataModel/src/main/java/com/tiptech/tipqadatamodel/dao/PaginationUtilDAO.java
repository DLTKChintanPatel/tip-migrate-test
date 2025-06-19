package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.function.UnaryOperator;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "paginationUtilDAO")
@Transactional
public class PaginationUtilDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(UtilDAO.class);
    public ObjectMapper objectMapper = new ObjectMapper();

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
    public static CteQueryResponseDTO getItemMastersCTE(String cteName, String lockString, String tableName, String pnColumnName, boolean isOrigBu,  String businessUnitsCte) {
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
        if (isOrigBu) {
            sql.append("                        WHERE ORIG_BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + "))\n");
        } else {
            sql.append("                        WHERE BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + "))\n");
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


    // Determine if access is managed by site code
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

    public String parseFilterOptionsToSqlString(JsonNode filterOptions, Map<String, Map<String,String>> columnMapping) {
        if (filterOptions.isArray() && filterOptions.size() == 3 && filterOptions.get(1).isTextual()
                && isComparisonOperator(filterOptions.get(1).asText())) {
            StringBuilder dbColumnInfo = new StringBuilder();
            String columnName = filterOptions.get(0).asText();
            Map<String, String> mappedColumn = columnMapping.get(columnName);
            if (mappedColumn == null) {
                mappedColumn = DynamicColumnManager.getDynamicColumnProperties(columnName);
            }

            if (mappedColumn == null) {
                // #columnName will be replaced in the modifyFilterString function
                dbColumnInfo.append("#").append(columnName);
            } else {
                Pair<String, List<String>> filteringTableAndColumns = getTableAndColumnsNameForFiltering(mappedColumn);
                dbColumnInfo.append(getFilterConditionSqlString(filteringTableAndColumns.getLeft(), filteringTableAndColumns.getRight()));
            }

            StringBuilder baseResultInfo = new StringBuilder();
            String operator = filterOptions.get(1).asText();
            boolean skipDateConversion = mappedColumn != null && "true".equals(mappedColumn.get("skipDateConversion"));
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
        for (int i = 0; i < filterOptions.size(); i++) {
            JsonNode element = filterOptions.get(i);

            if (element.isTextual() && isLogicalOperator(element.asText())) {
                // Logical operator (and/or)
                filterString.append(" ").append(element.asText().toUpperCase()).append(" ");
            } else if (element.isArray()) {
                // Recursively handle nested arrays
                filterString.append("(").append(parseFilterOptionsToSqlString(element, columnMapping)).append(")");
            }
        }

        return filterString.toString();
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
        } else if (dateUtils.isValidDate(filterValueNode.asText())) {
            // Handle date values
            String value = normalizeDateString(filterValueNode.asText(), skipDateConversion);
            filterValue = isMSSQLDatabase() ? "'" + value + "'" :
                    "TO_DATE('" +  value + "', 'YYYY-MM-DD HH24:MI:SS')";
        } else {
            if ("contains".equals(operator) || "notcontains".equals(operator)) {
                filterValue = "'%" + filterValueNode.asText() + "%'";
            } else if ("startswith".equals(operator)) {
                filterValue = "'" + filterValueNode.asText() + "%'";
            } else if ("endswith".equals(operator)) {
                filterValue = "'%" + filterValueNode.asText() + "'";
            } else {
                filterValue = "'" + filterValueNode.asText() + "'";
            }
        }
        return filterValue;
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
            sql.append(mainResultAlias + "." + sortingColumn.get(0) + " " + sortOrder + "\n");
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

            sql.append(getNestedConcatString(sortColStrList));
            sql.append(" " + sortOrder);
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

    public String getPaginatedResultsQueryStringWithWhereClause(String finalResultCte, String aliasName, String whereClause) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT " + aliasName + ".*, \n");
        sql.append(" COUNT(*) OVER () AS TotalCount \n");
        sql.append(" FROM " + finalResultCte + " " + aliasName + getNolockString());
        sql.append(" WHERE " + whereClause + "\n");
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
     * Prepares a paginated native SQL query with filtering, sorting, and pagination capabilities.
     * This method constructs a complete SQL query based on the provided parameters and options,
     * applying filters, sorting criteria, and pagination limits as specified.
     *
     * @param qOptions The query options containing selection criteria, lists, and dates to be used in the query.
     * @param loadOptions A map of options for loading data, including filter, sort, skip, and take parameters.
     * @param exportingData A flag indicating whether the query is for data export (true) or regular pagination (false).
     *                     When true, pagination limits are not applied.
     * @param sql The StringBuilder containing the initial part of the SQL query to be completed.
     * @param mainCteName The name of the main Common Table Expression (CTE) to be used in the query.
     * @param defaultOrderByColumn The default column name to use for sorting when no explicit sort options are provided.
     * @param columnMapping A mapping of display column names to their database representations and properties.
     * @param modifyFilterString A function to modify the filter string before it's applied to the query, or null if no modification is needed.
     * @param modifySortQueryString A function to modify the sort query string before it's applied to the query, or null if no modification is needed.
     * @return A configured NativeQuery object ready for execution, with all parameters set according to the provided options.
     */
    public NativeQuery<Object[]> preparePaginationQuery(QueryOptionsDTO qOptions, Map<String, String> loadOptions,
                                                        Boolean exportingData, StringBuilder sql,
                                                        String mainCteName, String defaultOrderByColumn,
                                                        Map<String, Map<String,String>> columnMapping,
                                                        UnaryOperator<String> modifyFilterString,
                                                        UnaryOperator<String> modifySortQueryString) {
        if (qOptions != null && qOptions.getSelects() != null) {
            updateEnumWithCustomFields(qOptions.getSelects());
        }

        String filterString = "";
        if (loadOptions != null && loadOptions.containsKey("filter")) {
            filterString = getFilterString(loadOptions.get("filter"), columnMapping);
            if (modifyFilterString != null) {
                filterString = modifyFilterString.apply(filterString);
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

        if (qOptions != null && qOptions.getCriteria() != null) {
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

        final String queryAlias = "PR";
        sql.append(getPaginatedResultsQueryString(mainCteName, queryAlias));


        if (isListNullOrEmpty(sortOptions)) {
            sql.append("ORDER BY ").append(queryAlias + ".").append(defaultOrderByColumn).append(" DESC");
        } else {
            StringBuilder sortQueryString = new StringBuilder();
            for (int i = 0; i < sortOptions.size(); i++) {
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String, String> columnInfo = columnMapping.get(sortSelector);
                if (columnInfo == null) {
                    columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
                }
                if (columnInfo == null) {
                    sortQueryString.append(i == 0 ? "ORDER BY " : ", ");
                    // #sortSelector will be replaced in the modifySortQueryString function
                    sortQueryString.append("#").append(sortSelector).append(" ").append(sortOrder).append("\n");
                } else {
                    sortQueryString.append(getSortQueryString(columnInfo, sortOrder, queryAlias, i == 0)).append("\n");
                }
            }
            if (modifySortQueryString != null) {
                sql.append(modifySortQueryString.apply(sortQueryString.toString()));
            } else {
                sql.append(sortQueryString);
            }
        }

        if (!Boolean.TRUE.equals(exportingData)) {
            getSkipAndTakeRowQueryString(loadOptions, sql);
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery<Object[]> query = session.createNativeQuery(sql.toString(), Object[].class);

        if (!Boolean.TRUE.equals(exportingData)) {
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

        return query;
    }
}