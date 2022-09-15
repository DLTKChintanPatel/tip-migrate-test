// LINT_TAG BA84C21ACEB59B75D35BFEFE53B3AF08BE1D195A0BA7E1944D2B914E03530109
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;

@Repository(value = "GDashboardAssignedUsersDAO")
public class GDashboardAssignedUsersDAO extends GDashboardDAO {
    @Autowired
    private UtilDAO utilDAO;

    public Map<String,Map<String,Integer>> getAssignedNcCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, NC_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM NONCONFORM \n");
        sql.append("WHERE NC_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "NONCONFORM", "NC_SUPPLIER"));
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = NC_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (NC_STATUS <> 'VD') \n");
        sql.append("AND (NC_STATUS <> 'CLS') \n");
        sql.append("GROUP BY BUSINESS_UNIT, NC_WHO_RESP ");

        LOGGER.debug("getAssignedNcCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getApprNcCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM NONCONFORM N \n");
        sql.append("INNER JOIN NC_APPR APPR ON APPR.NCSN = N.NCSN AND APPR.BUSINESS_UNIT = N.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "N", "NC_SUPPLIER"));
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (N.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND N.NC_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM NC_APPR APPR2 WHERE APPR2.NCSN = APPR.NCSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY N.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedNcCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedCaCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, CA_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CORRECT \n");
        sql.append("WHERE CA_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "CORRECT", "CA_SUPPLIER"));
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = CA_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND (CA_STATUS <> 'VD') \n");
        sql.append("AND (CA_STATUS <> 'CLS') \n");
        sql.append("GROUP BY BUSINESS_UNIT, CA_WHO_RESP ");

        LOGGER.debug("getCaCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getApprCaCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT C.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CORRECT C \n");
        sql.append("INNER JOIN CA_APPR APPR ON APPR.CASN = C.CASN AND APPR.BUSINESS_UNIT = C.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "C", "CA_SUPPLIER"));
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (C.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND C.CA_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CA_APPR APPR2 WHERE APPR2.CASN = APPR.CASN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY C.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedCACounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedChCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, CH_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CH_IDENTIFICATION \n");
        sql.append("WHERE CH_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = CH_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (CH_STATUS <> 'VD') \n");
        sql.append("AND (CH_STATUS <> 'CLS') \n");
        sql.append("GROUP BY BUSINESS_UNIT, CH_WHO_RESP ");

        LOGGER.debug("getAssignedChCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getApprChCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT C.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CH_IDENTIFICATION C \n");
        sql.append("INNER JOIN CH_APPR APPR ON APPR.CHSN = C.CHSN AND APPR.BUSINESS_UNIT = C.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (C.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND C.CH_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CH_APPR APPR2 WHERE APPR2.CHSN = APPR.CHSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY C.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedCHCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedAmCounts(Session session, List<String> assignTO, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, ASSIGNED_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM AM_RECORD \n");
        sql.append("WHERE ASSIGNED_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignTOList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "AM_RECORD", "SUPPLIER"));
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = ASSIGNED_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (R_STATUS = 'A') \n");
        sql.append("AND (AUDIT_STATUS <> 'C') \n");
        sql.append("GROUP BY BUSINESS_UNIT, ASSIGNED_TO ");

        LOGGER.debug("getAssignedAmCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignTOList", assignTO);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedDmCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM DM_DOCUMENT \n");
        sql.append("WHERE WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND (DM_STATUS IN ('WE', 'WA', 'WR') ) \n");
        sql.append("GROUP BY BUSINESS_UNIT, WHO_RESP ");

        LOGGER.debug("getAssignedDmCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getApprDmCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT DM.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM DM_DOCUMENT DM \n");
        sql.append("INNER JOIN DM_APPR APPR ON APPR.DMSN = DM.DMSN AND APPR.BUSINESS_UNIT = DM.BUSINESS_UNIT AND APPR.DOC_REV = DM.DOC_REV \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (APPR.APPROVED_BY IS NULL OR APPR.APPROVED_BY = '') \n");
        sql.append("AND (DM.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND DM.DM_STATUS = 'WA' \n");
        sql.append("GROUP BY DM.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedDmCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;

    }

    /*
    public Map<String,Map<String,Integer>> getAssignedRiCriteriaCounts(Session session, List<String> logins) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT RI_CRITERIA.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID, COUNT (1) AS TOTCNT \n");
        sql.append("FROM RI_CRITERIA \n");
        sql.append("INNER JOIN RI_SETUP ON RI_CRITERIA.BUSINESS_UNIT = RI_SETUP.BUSINESS_UNIT AND  \n");
        sql.append("      RI_SETUP.RISETUP_SN = (SELECT MAX (RISETUP_SN) FROM RI_SETUP WHERE BUSINESS_UNIT = RI_CRITERIA.BUSINESS_UNIT) AND \n");
        sql.append("      RI_SETUP.REQ_CRIT_APPROVAL = 'T' \n");
        sql.append("INNER JOIN G_SEC_TO_APPR_GRP ON G_SEC_TO_APPR_GRP.APPROVAL_GROUP = RI_SETUP.APPROVAL_GROUP AND \n");
        sql.append("      G_SEC_TO_APPR_GRP.BUSINESS_UNIT = RI_CRITERIA.BUSINESS_UNIT \n");
        sql.append("INNER JOIN AC_ID_SECGRP_REL ON AC_ID_SECGRP_REL.SECURITY_GROUP = G_SEC_TO_APPR_GRP.SECURITY_GROUP AND \n");
        sql.append("      AC_ID_SECGRP_REL.BUSINESS_UNIT = RI_CRITERIA.BUSINESS_UNIT \n");
        sql.append("WHERE RI_CRITERIA.CRIT_STATUS = 'W' \n");
        sql.append("AND RI_CRITERIA.R_STATUS = 'A' \n");
        sql.append("AND AC_ID_SECGRP_REL.LOGINID IN ( :loginsList )  \n");
        sql.append("AND RI_CRITERIA.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = AC_ID_SECGRP_REL.LOGINID AND ALLOW_BU_ACCESS = 'T') \n");

        sql.append("GROUP BY RI_CRITERIA.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");

        LOGGER.debug("getAssignedRiCriteriaCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("loginsList", logins);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedRiCommCritCounts(Session session, List<String> logins) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT RI_COMM_CRIT.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID, COUNT (1) AS TOTCNT \n");
        sql.append("FROM RI_COMM_CRIT \n");
        sql.append("INNER JOIN RI_SETUP ON RI_COMM_CRIT.BUSINESS_UNIT = RI_SETUP.BUSINESS_UNIT AND  \n");
        sql.append("      RI_SETUP.RISETUP_SN = (SELECT MAX (RISETUP_SN) FROM RI_SETUP WHERE BUSINESS_UNIT = RI_COMM_CRIT.BUSINESS_UNIT) AND \n");
        sql.append("      RI_SETUP.REQ_CRIT_APPROVAL = 'T' \n");
        sql.append("INNER JOIN G_SEC_TO_APPR_GRP ON G_SEC_TO_APPR_GRP.APPROVAL_GROUP = RI_SETUP.APPROVAL_GROUP AND \n");
        sql.append("      G_SEC_TO_APPR_GRP.BUSINESS_UNIT = RI_COMM_CRIT.BUSINESS_UNIT \n");
        sql.append("INNER JOIN AC_ID_SECGRP_REL ON AC_ID_SECGRP_REL.SECURITY_GROUP = G_SEC_TO_APPR_GRP.SECURITY_GROUP AND \n");
        sql.append("      AC_ID_SECGRP_REL.BUSINESS_UNIT = RI_COMM_CRIT.BUSINESS_UNIT \n");
        sql.append("WHERE RI_COMM_CRIT.CRIT_STATUS = 'W' \n");
        sql.append("AND AC_ID_SECGRP_REL.LOGINID IN ( :loginsList )  \n");

            sql.append("AND RI_COMM_CRIT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = AC_ID_SECGRP_REL.LOGINID AND ALLOW_BU_ACCESS = 'T') \n");

        sql.append("GROUP BY RI_COMM_CRIT.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");

        LOGGER.debug("getAssignedRiCommCritCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("loginsList", logins);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }


    public Map<String,Map<String,Integer>> getAssignedIpCriteriaCounts(Session session, List<String> logins) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT IP_CRITERIA.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID, COUNT (1) AS TOTCNT \n");
        sql.append("FROM IP_CRITERIA \n");
        sql.append("INNER JOIN IP_SETUP ON IP_CRITERIA.BUSINESS_UNIT = IP_SETUP.BUSINESS_UNIT AND  \n");
        sql.append("      IP_SETUP.IPSETUP_SN = (SELECT MAX (IPSETUP_SN) FROM IP_SETUP WHERE BUSINESS_UNIT = IP_CRITERIA.BUSINESS_UNIT) AND \n");
        sql.append("      IP_SETUP.REQ_CRIT_APPROVAL = 'T' \n");
        sql.append("INNER JOIN G_SEC_TO_APPR_GRP ON G_SEC_TO_APPR_GRP.APPROVAL_GROUP = IP_SETUP.APPROVAL_GROUP AND \n");
        sql.append("      G_SEC_TO_APPR_GRP.BUSINESS_UNIT = IP_CRITERIA.BUSINESS_UNIT \n");
        sql.append("INNER JOIN AC_ID_SECGRP_REL ON AC_ID_SECGRP_REL.SECURITY_GROUP = G_SEC_TO_APPR_GRP.SECURITY_GROUP AND \n");
        sql.append("      AC_ID_SECGRP_REL.BUSINESS_UNIT = IP_CRITERIA.BUSINESS_UNIT \n");
        sql.append("WHERE IP_CRITERIA.CRIT_STATUS = 'W' \n");
        sql.append("AND AC_ID_SECGRP_REL.LOGINID IN ( :loginsList )  \n");
        sql.append("AND IP_CRITERIA.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = AC_ID_SECGRP_REL.LOGINID AND ALLOW_BU_ACCESS = 'T') \n");
        sql.append("GROUP BY IP_CRITERIA.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");

        LOGGER.debug("getAssignedIpCriteriaCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("loginsList", logins);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedIpCommCritCounts(Session session, List<String> logins) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT IP_COMM_CRIT.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID, COUNT (1) AS TOTCNT \n");
        sql.append("FROM IP_COMM_CRIT \n");
        sql.append("INNER JOIN IP_SETUP ON IP_COMM_CRIT.BUSINESS_UNIT = IP_SETUP.BUSINESS_UNIT AND  \n");
        sql.append("      IP_SETUP.IPSETUP_SN = (SELECT MAX (IPSETUP_SN) FROM IP_SETUP WHERE BUSINESS_UNIT = IP_COMM_CRIT.BUSINESS_UNIT) AND \n");
        sql.append("      IP_SETUP.REQ_CRIT_APPROVAL = 'T' \n");
        sql.append("INNER JOIN G_SEC_TO_APPR_GRP ON G_SEC_TO_APPR_GRP.APPROVAL_GROUP = IP_SETUP.APPROVAL_GROUP AND \n");
        sql.append("      G_SEC_TO_APPR_GRP.BUSINESS_UNIT = IP_COMM_CRIT.BUSINESS_UNIT \n");
        sql.append("INNER JOIN AC_ID_SECGRP_REL ON AC_ID_SECGRP_REL.SECURITY_GROUP = G_SEC_TO_APPR_GRP.SECURITY_GROUP AND \n");
        sql.append("      AC_ID_SECGRP_REL.BUSINESS_UNIT = IP_COMM_CRIT.BUSINESS_UNIT \n");
        sql.append("WHERE IP_COMM_CRIT.CRIT_STATUS = 'W' \n");
        sql.append("AND AC_ID_SECGRP_REL.LOGINID IN ( :loginsList )  \n");

            sql.append("AND IP_COMM_CRIT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = AC_ID_SECGRP_REL.LOGINID AND ALLOW_BU_ACCESS = 'T') \n");

        sql.append("GROUP BY IP_COMM_CRIT.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");

        LOGGER.debug("getAssignedIpCommCritCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("loginsList", logins);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }
*/

    public Map<String,Map<String,Integer>> getAssignedApqCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, APQ_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM APQ_RECORD \n");
        sql.append("WHERE APQ_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "APQ_RECORD", "APQ_SUPPLIER"));
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = APQ_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (APQ_STATUS <> 'VD') \n");
        sql.append("AND (APQ_STATUS <> 'CLS') \n");
        sql.append("GROUP BY BUSINESS_UNIT, APQ_WHO_RESP ");

        LOGGER.debug("getAssignedApqCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getApprAPQCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT AR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM APQ_RECORD AR \n");
        sql.append("INNER JOIN APQ_APPR APPR ON APPR.APQSN = AR.APQSN AND APPR.BUSINESS_UNIT = AR.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "AR", "APQ_SUPPLIER"));
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (AR.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND AR.APQ_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM APQ_APPR APPR2 WHERE APPR2.APQSN = APPR.APQSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY AR.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedApqCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToApqTaskCounts(Session session, List<String> assignTo, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT APQ_RECORD.BUSINESS_UNIT, APQ_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM APQ_RECORD \n");
        sql.append("INNER JOIN (SELECT DISTINCT APQSN, BUSINESS_UNIT, ASSIGN_TO FROM APQ_TASK_PLAN WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')) APQ_TASK_PLAN " +
                "ON APQ_RECORD.APQSN = APQ_TASK_PLAN.APQSN AND APQ_RECORD.BUSINESS_UNIT = APQ_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE APQ_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "APQ_RECORD", "APQ_SUPPLIER"));
        sql.append("AND (APQ_RECORD.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = APQ_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (APQ_RECORD.APQ_STATUS <> 'VD') \n");
        sql.append("AND (APQ_RECORD.APQ_STATUS <> 'CLS') \n");
        sql.append("GROUP BY APQ_RECORD.BUSINESS_UNIT, APQ_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getAssignedToApqTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignToList", assignTo);


        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedRskCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, RSK_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM RSK_RECORD \n");
        sql.append("WHERE RSK_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "RSK_RECORD", "RSK_SUPPLIER"));
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = RSK_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (RSK_STATUS <> 'VD') \n");
        sql.append("AND (RSK_STATUS <> 'CLS') \n");
        sql.append("GROUP BY BUSINESS_UNIT, RSK_WHO_RESP ");

        LOGGER.debug("getAssignedRskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getApprRskCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT RR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM RSK_RECORD RR \n");
        sql.append("INNER JOIN RSK_APPR APPR ON APPR.RSKSN = RR.RSKSN AND APPR.BUSINESS_UNIT = RR.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "RR", "RSK_SUPPLIER"));
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (RR.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND RR.RSK_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM RSK_APPR APPR2 WHERE APPR2.RSKSN = APPR.RSKSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY RR.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedRskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToRskTaskCounts(Session session, List<String> assignTo, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT RSK_RECORD.BUSINESS_UNIT, RSK_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM RSK_RECORD \n");
        sql.append("INNER JOIN (SELECT DISTINCT RSKSN, BUSINESS_UNIT, ASSIGN_TO FROM RSK_TASK_PLAN WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')) RSK_TASK_PLAN " +
                "ON RSK_RECORD.RSKSN = RSK_TASK_PLAN.RSKSN AND RSK_RECORD.BUSINESS_UNIT = RSK_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE RSK_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "RSK_RECORD", "RSK_SUPPLIER"));
        sql.append("AND (RSK_RECORD.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = RSK_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (RSK_RECORD.RSK_STATUS <> 'VD') \n");
        sql.append("AND (RSK_RECORD.RSK_STATUS <> 'CLS') \n");
        sql.append("GROUP BY RSK_RECORD.BUSINESS_UNIT, RSK_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getAssignedToRskTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignToList", assignTo);


        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedFmeCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, FME_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM FME_RECORD \n");
        sql.append("WHERE FME_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "FME_RECORD", "FME_SUPPLIER"));
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = FME_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (FME_STATUS <> 'VD') \n");
        sql.append("AND (FME_STATUS <> 'CLS') \n");
        sql.append("GROUP BY BUSINESS_UNIT, FME_WHO_RESP ");

        LOGGER.debug("getAssignedFmeCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getApprFmeCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT FR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM FME_RECORD FR \n");
        sql.append("INNER JOIN FME_APPR APPR ON APPR.FMESN = FR.FMESN AND APPR.BUSINESS_UNIT = FR.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "FR", "FME_SUPPLIER"));
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (FR.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND FR.FME_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM FME_APPR APPR2 WHERE APPR2.FMESN = APPR.FMESN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY FR.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedFmeCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToFmeTaskCounts(Session session, List<String> assignTo, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT FME_RECORD.BUSINESS_UNIT, FME_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM FME_RECORD \n");
        sql.append("INNER JOIN (SELECT DISTINCT FMESN, BUSINESS_UNIT, ASSIGN_TO FROM FME_TASK_PLAN WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')) FME_TASK_PLAN " +
                "ON FME_RECORD.FMESN = FME_TASK_PLAN.FMESN AND FME_RECORD.BUSINESS_UNIT = FME_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE FME_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "FME_RECORD", "FME_SUPPLIER"));
        sql.append("AND (FME_RECORD.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = FME_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (FME_RECORD.FME_STATUS <> 'VD') \n");
        sql.append("AND (FME_RECORD.FME_STATUS <> 'CLS') \n");
        sql.append("GROUP BY FME_RECORD.BUSINESS_UNIT, FME_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getAssignedToFmeTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignToList", assignTo);


        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedCmCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, CM_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CM_RECORD \n");
        sql.append("WHERE CM_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "CM_RECORD", "CM_SUPPLIER"));
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = CM_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (CM_STATUS <> 'VD') \n");
        sql.append("AND (CM_STATUS <> 'CLS') \n");
        sql.append("GROUP BY BUSINESS_UNIT, CM_WHO_RESP ");

        LOGGER.debug("getAssignedCmCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getApprCmCounts(Session session, List<String> whoResp, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT RE.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CM_RECORD RE \n");
        sql.append("INNER JOIN CM_APPR APPR ON APPR.CMSN = RE.CMSN AND APPR.BUSINESS_UNIT = RE.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "RE", "CM_SUPPLIER"));
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (RE.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND RE.CM_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CM_APPR APPR2 WHERE APPR2.CMSN = APPR.CMSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY RE.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedCmCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToCmTaskCounts(Session session, List<String> assignTo, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT CM_RECORD.BUSINESS_UNIT, CM_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CM_RECORD \n");
        sql.append("INNER JOIN (SELECT DISTINCT CMSN, BUSINESS_UNIT, ASSIGN_TO FROM CM_TASK_PLAN WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')) CM_TASK_PLAN " +
                "ON CM_RECORD.CMSN = CM_TASK_PLAN.CMSN AND CM_RECORD.BUSINESS_UNIT = CM_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE CM_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "CM_RECORD", "CM_SUPPLIER"));
        sql.append("AND (CM_RECORD.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = CM_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (CM_RECORD.CM_STATUS <> 'VD') \n");
        sql.append("AND (CM_RECORD.CM_STATUS <> 'CLS') \n");
        sql.append("GROUP BY CM_RECORD.BUSINESS_UNIT, CM_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getAssignedToCmTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignToList", assignTo);


        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToNcTaskCounts(Session session, List<String> assignTo, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT NONCONFORM.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM NONCONFORM \n");
        sql.append("INNER JOIN NC_TASK_PLAN ON NONCONFORM.NCSN = NC_TASK_PLAN.NCSN AND NONCONFORM.BUSINESS_UNIT = NC_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE NC_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "NONCONFORM", "NC_SUPPLIER"));
        sql.append("AND (NC_TASK_PLAN.TASK_COMPLETE = 'F') \n");

        sql.append("AND (NONCONFORM.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = NC_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (NONCONFORM.NC_STATUS <> 'VD') \n");
        sql.append("AND (NONCONFORM.NC_STATUS <> 'CLS') \n");
        sql.append("GROUP BY NONCONFORM.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getAssignedToNcTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignToList", assignTo);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToCaTaskCounts(Session session, List<String> assignTo, List<String> suppliers) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT CORRECT.BUSINESS_UNIT, CA_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CORRECT \n");
        sql.append("INNER JOIN CA_TASK_PLAN ON CORRECT.CASN = CA_TASK_PLAN.CASN AND CORRECT.BUSINESS_UNIT = CA_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE CA_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append(utilDAO.getSupplierRestrictSqlBySupplierList(suppliers, "CORRECT", "CA_SUPPLIER"));
        sql.append("AND (CA_TASK_PLAN.VERIFIED_BY IS NULL OR CA_TASK_PLAN.VERIFIED_BY = '') \n");
        sql.append("AND (CORRECT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = CA_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (CORRECT.CA_STATUS <> 'VD') \n");
        sql.append("AND (CORRECT.CA_STATUS <> 'CLS') \n");
        sql.append("GROUP BY CORRECT.BUSINESS_UNIT, CA_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getAssignedToCaTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignToList", assignTo);


        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToDMTaskCounts(Session session, List<String> assignTo) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT DM_DOCUMENT.BUSINESS_UNIT, G_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM DM_DOCUMENT \n");
        sql.append("INNER JOIN G_TASK_PLAN ON DM_DOCUMENT.DMSN = G_TASK_PLAN.SN AND DM_DOCUMENT.BUSINESS_UNIT = G_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE G_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append("AND (G_TASK_PLAN.VERIFIED_BY IS NULL OR G_TASK_PLAN.VERIFIED_BY = '') \n");
        sql.append("AND (DM_DOCUMENT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = G_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

        sql.append("AND (DM_DOCUMENT.DM_STATUS <> 'VD') \n");
        sql.append("AND (DM_DOCUMENT.DM_STATUS <> 'CLS') \n");
        sql.append("GROUP BY DM_DOCUMENT.BUSINESS_UNIT, G_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getAssignedToDMTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignToList", assignTo);


        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getActionItemCounts(Session session, List<String> assignTo) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT ai.BUSINESS_UNIT, ai.ASSIGNED_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM ACTION_ITEM ai \n");
        sql.append("INNER JOIN (\n");
        sql.append("    SELECT WORK_ORDER, \n");
        sql.append("    ACTION_ITEM_NUMBER, \n");
        sql.append("    BUSINESS_UNIT, \n");
        sql.append("    MAX(REVISION) REVISION\n");
        sql.append("    FROM ACTION_ITEM \n");
        sql.append("    GROUP BY  \n");
        sql.append("       WORK_ORDER,\n");
        sql.append("       ACTION_ITEM_NUMBER,\n");
        sql.append("          BUSINESS_UNIT \n");
        sql.append("    ) ai2\n");
        sql.append("    ON ai2.ACTION_ITEM_NUMBER = ai.ACTION_ITEM_NUMBER \n");
        sql.append("    AND ai2.BUSINESS_UNIT = ai.BUSINESS_UNIT \n");
        sql.append("    AND ai2.REVISION = ai.REVISION ");
        sql.append(" INNER JOIN G_WORK_ORDERS gwo ON \n");
        sql.append(" 	gwo.WORK_ORDER = ai.WORK_ORDER \n");
        sql.append(" 	AND gwo.BUSINESS_UNIT = ai.BUSINESS_UNIT \n");
        sql.append("WHERE ai.R_STATUS = 'A'\n");
        sql.append("AND gwo.R_STATUS = 'A'\n");
        sql.append("AND ai.STATUS <> 'CLS'\n");
        sql.append("AND ai.ASSIGNED_TO ");

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append("AND (ai.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM " +
                "WHERE LOGINID = ai.ASSIGNED_TO AND ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("GROUP BY ai.BUSINESS_UNIT, ai.ASSIGNED_TO ");

        LOGGER.debug("getAssignedToCmTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignToList", assignTo);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

}
