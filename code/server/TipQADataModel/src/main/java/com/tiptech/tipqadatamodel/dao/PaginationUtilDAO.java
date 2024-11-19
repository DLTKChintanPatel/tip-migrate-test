package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

@Repository(value = "paginationUtilDAO")
@Transactional
public class PaginationUtilDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(UtilDAO.class);
    public ObjectMapper objectMapper = new ObjectMapper();

    public static CteQueryResponseDTO getCountryCodeByLoginIdCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "CountryCodesByLoginId";
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT COUNTRY_CODE \n" +
                "    FROM AC_ID_COUNTRY_CODE_REL " + lockString + " \n" +
                "    WHERE LOGINID = :loginId \n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    public static CteQueryResponseDTO getBusinessUnitsCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "BusinessUnits";
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT DISTINCT BUSINESS_UNIT \n" +
                "    FROM G_BUSINESS_UNIT " + lockString + "\n" +
                "    WHERE BUSINESS_UNIT IN (:buList) \n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }



    // Retrieve item master information and categorize items based on country code and proprietary status
    public static CteQueryResponseDTO getItemMastersCTE(String lockString, String tableName, String pnColumnName, boolean isOrigBu,  String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "ItemMasterInfo";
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
    public static CteQueryResponseDTO getExportLicensesCTE(String lockString, String currentDate, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "ExportLicenses";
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
    public static CteQueryResponseDTO getExportControlActiveCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "ExportControlActive";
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


    // Retrieve security group information for the logged-in user
    public static CteQueryResponseDTO getSecurityGroupInfoCTE(String lockString, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "SecurityGroupInfo";
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT \n" +
                "        CASE WHEN ALLOW_PROPRIETARY_ATTACHMENTS = 'T' THEN 1 ELSE 0 END AS ALLOW_PROPRIETARY_ATTACHMENTS \n" +
                "    FROM AC_SECURITY_GROUP " + lockString + "\n" +
                "    WHERE SECURITY_GROUP IN (SELECT SECURITY_GROUP FROM AC_ID_SECGRP_REL " + lockString + " WHERE LOGINID = :loginId) \n" +
                "    AND BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + ") \n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }


    // Common Table Expression to check if any associated part number is proprietary ('T')
    //TODO: Maybe only used for Audit Management feature
    public static CteQueryResponseDTO getProprietaryPartCheckCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "ProprietaryPartCheck";
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT DISTINCT AMSN\n" +
                "    FROM AM_AUDIT_TO_PN AATP " + lockString + "\n" +
                "    INNER JOIN ItemMasterInfo IMI " + lockString + " ON AATP.PART_NUMBER = IMI.PART_NUMBER\n" +
                "    WHERE IMI.PROPRIETARY = 'T'\n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }


    // Determine if access is managed by site code
    public static CteQueryResponseDTO getManageBySiteCodeCTE(String lockString, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "ManageBySiteCode";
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
    public static CteQueryResponseDTO getRestrictSupplierCTE(String lockString, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "RestrictSupplier";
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
    public static CteQueryResponseDTO getSupplierSiteCodesCTE(String lockString, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "SupplierSiteCodes";
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT SUPPLIER_NUMBER, SITE_CODE\n" +
                "    FROM AC_ID_SUPPLIER_REL "+lockString+"\n" +
                "    WHERE LOGINID = :loginId \n" +
                "    AND BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + ")\n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    public String parseFilterOptionsToSqlString (JsonNode filterOptions,  Map<String, Map<String,String>> result) {
        if (filterOptions.isArray() && filterOptions.size() == 3 && filterOptions.get(1).isTextual() &&  isComparisonOperator(filterOptions.get(1).asText())) {
            StringBuilder dbColumnInfo = new StringBuilder();
            StringBuilder dbColumnInfo1 = new StringBuilder();
            StringBuilder baseResultInfo = new StringBuilder();
            String column = filterOptions.get(0).asText();
            String operator = filterOptions.get(1).asText();
            String value = "";
            String[] splitValue = null;

            Map<String, String> mappedColumn = result.get(column);

            if(mappedColumn.containsKey("dbName") && mappedColumn.get("dbName").startsWith("AC_IDS")){

                dbColumnInfo.append("CONCAT(COALESCE("+mappedColumn.get("dbName")+"."+mappedColumn.get("columnName1")+", ''), ' ',COALESCE("+mappedColumn.get("dbName")+"."+mappedColumn.get("columnName2")+", ''))");
            }else if(mappedColumn.containsKey("dbName") && mappedColumn.containsKey("columnName1") && !mappedColumn.containsKey("columnName2")) {
                dbColumnInfo.append(mappedColumn.get("dbName"));
                dbColumnInfo.append(".");
                dbColumnInfo.append(mappedColumn.get("columnName1"));
            }

            // Handle numbers and strings
            if (filterOptions.get(2).isNumber()) {
                if("contains".equals(operator)){
                    value = "'%" + filterOptions.get(2).asText() + "%'";
                }else{
                    value = filterOptions.get(2).asText();
                }
            } else {
                if("contains".equals(operator)){
                    value = "'%" + filterOptions.get(2).asText() + "%'";
                }else{
                    value = "'" + filterOptions.get(2).asText() + "'";
                }
            }

            if ("contains".equals(operator)) {
                baseResultInfo.append(dbColumnInfo + " " + "LIKE" + " " + value);
            }else{
                baseResultInfo.append(dbColumnInfo + " " + operator + " " + value);
            }

            return baseResultInfo.toString();
        }
        StringBuilder filterString = new StringBuilder();

        for (int i = 0; i < filterOptions.size(); i++) {
            JsonNode element = filterOptions.get(i);

            if (element.isTextual() && isLogicalOperator(element.asText())) {
                // Logical operator (and/or)
                filterString.append(" ").append(element.asText().toUpperCase()).append(" ");
            } else if (element.isArray()) {
                // Recursively handle nested arrays
                filterString.append("(").append(parseFilterOptionsToSqlString(element, result)).append(")");
            }
        }

        return filterString.toString();
    }

    public static boolean isComparisonOperator(String operator) {
        return operator.equals("=") || operator.equals("<") || operator.equals(">") || operator.equals("<=") || operator.equals(">=") || operator.equals("<>") || operator.equals("contains");
    }

    public static boolean isLogicalOperator(String operator) {
        return operator.equalsIgnoreCase("and") || operator.equalsIgnoreCase("or");
    }

    public Pair<String, String> getSortOptions(String sortOptionsString) {
        Pair<String, String> result = new Pair<>();
        try {
            JsonNode rootNode = objectMapper.readTree(sortOptionsString);
            String sortOrder = "";
            if (rootNode.isArray() && rootNode.size() > 0) {
                JsonNode firstElement = rootNode.get(0);

                String sortSelector = firstElement.get("selector").asText();
                boolean desc = firstElement.get("desc").asBoolean();
                if (desc) {
                    sortOrder = "DESC";
                }
                result = new Pair<>(sortSelector, sortOrder);
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
        return result;
    }

    public String getFilterString(String filterOption, Map<String, Map<String,String>> result) {
        String filterString = "";
        try{
            JsonNode rootNode = objectMapper.readTree(filterOption);
            filterString = parseFilterOptionsToSqlString(rootNode, result);
        } catch (IOException e) {
            e.printStackTrace();
        }
        return filterString;
    }

    public void getSortQueryString(Map<String, String> columnInfo, String sortOrder, StringBuilder sql) {
        if(columnInfo.containsKey("columnName1") && !columnInfo.containsKey("columnName2"))
        {
            sql.append("ORDER BY PR."+columnInfo.get("columnName1")+" "+sortOrder);
        }else if ((columnInfo.containsKey("columnName1") && columnInfo.containsKey("columnName2")) ||
                (columnInfo.containsKey("aliasName1") && columnInfo.containsKey("aliasName2"))){
            if(columnInfo.containsKey("dbName") && columnInfo.get("dbName").startsWith("AC_IDS"))
            {
                sql.append("ORDER BY CONCAT(COALESCE(PR."+columnInfo.get("aliasName1")+", ''), ' ',COALESCE(PR."+columnInfo.get("aliasName2")+", '')) "+sortOrder);
            }else{
                sql.append("ORDER BY CONCAT(COALESCE(PR."+columnInfo.get("columnName1")+", ''), ' ',COALESCE(PR."+columnInfo.get("columnName2")+", '')) "+sortOrder);
            }
        }
    }

    public void getSkipAndTakeRowQueryString(Map<String, String> loadOptions,StringBuilder sql) {
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            Long skipRows = Long.parseLong(loadOptions.get("skip"));
        }
        sql.append(" OFFSET :skipRows ROWS ");
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            sql.append(" FETCH NEXT :takeRows ROWS ONLY ");
        }
    }


    public String getFilterColumn(Map<String, String> loadOptions) {
        String column = "";
        try {
            JsonNode rootNode = objectMapper.readTree(loadOptions.get("filter"));
            column = rootNode.get(0).asText();
        } catch (IOException e) {
            e.printStackTrace();
        }
        return column;
    }


    // CountCTE: This CTE calculates the total number of rows in FinalResults
    // It's used to get the total count of records that match the criteria
    public static CteQueryResponseDTO getTotalResultCountCTE(String lockString, String finalQueryResultsCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "CountCTE";
        sql.append(" " + cteName + " AS ( \n" +
                "    SELECT COUNT(*) AS TotalCount \n" +
                "    FROM " + finalQueryResultsCte + " " + lockString + "\n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }


    // PaginatedResults: This CTE selects all columns from FinalResults
    // It's used as the base for our paginated output
    public static CteQueryResponseDTO getPaginatedResultsCTE(String lockString, String finalQueryResultsCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "PaginatedResults";
        sql.append(" " + cteName + " AS ( \n" +
                "    SELECT * \n" +
                "    FROM " + finalQueryResultsCte + " " + lockString + "\n" +
                ")");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    // Main SELECT statement: This combines the paginated results with the total count
    public static CteQueryResponseDTO getPaginatedResultsCTE123(String lockString, String paginatedResultsCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "PaginatedResults";

        sql.append("SELECT \n" +
                "    PR.*,  -- Select all columns from Paginated Results\n" +
                "    CC.TotalCount  -- Add the TotalCount column to each row\n" +
                "FROM PaginatedResults PR "+lockString+"\n" +
                "CROSS JOIN CountCTE CC "+lockString+"    -- CROSS JOIN adds TotalCount to each row of PaginatedResults\n");
        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }


    public String getPaginatedResultsQueryString(String lockString, String finalResultCte, String aliasName) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT " + aliasName + ".*, \n");
        sql.append(" COUNT(*) OVER () AS TotalCount \n");
        sql.append(" FROM " + finalResultCte + " " + aliasName + " " + lockString + "\n");
        return sql.toString();
    }


}
