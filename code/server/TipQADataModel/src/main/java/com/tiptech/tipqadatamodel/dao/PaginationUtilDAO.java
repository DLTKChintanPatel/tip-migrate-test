package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "paginationUtilDAO")
@Transactional
public class PaginationUtilDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(UtilDAO.class);

    public static CteQueryResponseDTO getCountryCodeByLoginIdCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "LoginCountryCodes";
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
    public static CteQueryResponseDTO getItemMastersCTE(String lockString, String tableName, String businessUnitsCte) {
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
                "    WHERE PART_NUMBER IN (SELECT PART_NUMBER FROM " + tableName + " " + lockString +
                "           WHERE ORIG_BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + "))\n" +
                "    AND BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + ")\n" +
                ")");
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


    //-- Determine if access is managed by site code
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

    //-- Check if the supplier is restricted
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

    //-- Retrieve supplier site codes for the logged-in user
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


}
