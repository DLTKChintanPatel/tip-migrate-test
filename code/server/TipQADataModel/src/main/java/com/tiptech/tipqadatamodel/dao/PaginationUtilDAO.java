package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "paginationUtilDAO")
@Transactional
public class PaginationUtilDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(UtilDAO.class);

    public static String getCountryCodeByLoginIdCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" LoginCountryCodes AS (\n" +
                "    SELECT COUNTRY_CODE \n" +
                "    FROM AC_ID_COUNTRY_CODE_REL " + lockString + " \n" +
                "    WHERE LOGINID = :loginId \n" +
                ")");

        return sql.toString();
    }

    public static String getBusinessUnitsCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("BusinessUnits AS (\n" +
                "    SELECT DISTINCT BUSINESS_UNIT \n" +
                "    FROM G_BUSINESS_UNIT " + lockString + "\n" +
                "    WHERE BUSINESS_UNIT IN (:buList) \n" +
                ")");

        return sql.toString();
    }



    // Retrieve item master information and categorize items based on country code and proprietary status
    public static String getItemMastersCTE(String lockString, String tableName, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" ItemMasterInfo AS (\n" +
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

        return sql.toString();
    }

    // Retrieve relevant export license information
    public static String getExportLicensesCTE(String lockString, String currentDate) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" ExportLicenses AS (\n" +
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
                "    WHERE EL.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits " + lockString + ")\n" +
                "    AND EL.R_STATUS = 'A'\n" +
                "    AND EL.IS_LICENSE_DELETED = 'F'\n" +
                "    AND EL.EXPORT_DATE_VALID >= " + currentDate + "\n" +
                ")");

        return sql.toString();
    }


    // Check if export control is active
    public static String getExportControlActiveCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" ExportControlActive AS (\n" +
                    "    SELECT TOP 1 CASE WHEN ACTIVATE_EXPORT_CONTROL='T' THEN 1 ELSE 0 END ACTIVATE_EXPORT_CONTROL\n" +
                    "    FROM G_SETUP " + lockString + "\n" +
                    "    ORDER BY GSETUP_SN DESC\n" +
                    ")");
        } else {
            sql.append(" ExportControlActive AS (\n" +
                    "    SELECT CASE WHEN ACTIVATE_EXPORT_CONTROL='T' THEN 1 ELSE 0 END ACTIVATE_EXPORT_CONTROL\n" +
                    "    FROM G_SETUP " + lockString + "\n" +
                    "    WHERE ROWNUM = 1\n"+
                    "    ORDER BY GSETUP_SN DESC\n" +
                    ")");
        }

        return sql.toString();
    }


    // Retrieve security group information for the logged-in user
    public static String getSecurityGroupInfoCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SecurityGroupInfo AS (\n" +
                "    SELECT \n" +
                "        CASE WHEN ALLOW_PROPRIETARY_ATTACHMENTS = 'T' THEN 1 ELSE 0 END AS ALLOW_PROPRIETARY_ATTACHMENTS \n" +
                "    FROM AC_SECURITY_GROUP " + lockString + "\n" +
                "    WHERE SECURITY_GROUP IN (SELECT SECURITY_GROUP FROM AC_ID_SECGRP_REL " + lockString + " WHERE LOGINID = :loginId) \n" +
                "    AND BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits " + lockString + ") \n" +
                ")");

        return sql.toString();
    }


    // Common Table Expression to check if any associated part number is proprietary ('T')
    //TODO: Maybe only used for Audit Management feature
    public static String getProprietaryPartCheckCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" ProprietaryPartCheck AS (\n" +
                "    SELECT DISTINCT AMSN\n" +
                "    FROM AM_AUDIT_TO_PN AATP " + lockString + "\n" +
                "    INNER JOIN ItemMasterInfo IMI " + lockString + " ON AATP.PART_NUMBER = IMI.PART_NUMBER\n" +
                "    WHERE IMI.PROPRIETARY = 'T'\n" +
                ")");

        return sql.toString();
    }


    //-- Determine if access is managed by site code
    public static String getManageBySiteCodeCTE(String lockString, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" ManageBySiteCode AS (\n" +
                    "    SELECT TOP 1 ACTIVATE_SUPPLIER_BY_SITE_CODE AS manageBySiteCode\n" +
                    "    FROM G_BUSINESS_UNIT " + lockString + " \n" +
                    "    WHERE BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " "+ lockString + ")\n" +
                    "    ORDER BY BUSINESS_UNIT_REV DESC\n" +
                    ")");
        } else {
            sql.append(" ManageBySiteCode AS (\n" +
                    "    SELECT ACTIVATE_SUPPLIER_BY_SITE_CODE AS manageBySiteCode\n" +
                    "    FROM G_BUSINESS_UNIT " + lockString + " \n" +
                    "    WHERE BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM " + businessUnitsCte + " " + lockString + ")\n" +
                    "    AND ROWNUM = 1\n"+
                    "    ORDER BY BUSINESS_UNIT_REV DESC\n" +
                    ")");
        }

        return sql.toString();
    }

    //-- Check if the supplier is restricted
    public static String getRestrictSupplierCTE(String lockString, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" RestrictSupplier AS (\n" +
                "    SELECT RESTRICT_SUPPLIER AS restrictSupplier\n" +
                "    FROM AC_IDS_BUM "+lockString+"\n" +
                "    WHERE LOGINID = :loginId \n" +
                "    AND BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                ")");

        return sql.toString();
    }

    //-- Retrieve supplier site codes for the logged-in user
    public static String getSupplierSiteCodesCTE(String lockString, String businessUnitsCte) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SupplierSiteCodes AS (\n" +
                "    SELECT SUPPLIER_NUMBER, SITE_CODE\n" +
                "    FROM AC_ID_SUPPLIER_REL "+lockString+"\n" +
                "    WHERE LOGINID = :loginId \n" +
                "    AND BUSINESS_UNIT in (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                ")");

        return sql.toString();
    }


}
