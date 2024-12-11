// LINT_TAG 24BBE4CEA479DA49317A2178E0A708246FB89D59AF1DB295687C80225E8825C5
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;

@Repository(value = "GDashboardAssignedUsersDAO")
public class GDashboardAssignedUsersDAO extends GDashboardDAO {

    public Map<String,Map<String,Integer>> getAssignedNcCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, NC_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM NONCONFORM").append(getNolockString()).append("\n");
        sql.append("WHERE NC_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = NC_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getApprNcCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM NONCONFORM N").append(getNolockString()).append("\n");
        sql.append("INNER JOIN NC_APPR APPR").append(getNolockString()).append("\n")
                .append("ON APPR.NCSN = N.NCSN AND APPR.BUSINESS_UNIT = N.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (N.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND N.NC_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM NC_APPR APPR2").append(getNolockString()).append("\n")
                .append("WHERE APPR2.NCSN = APPR.NCSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY N.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedNcCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedCaCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, CA_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CORRECT").append(getNolockString()).append("\n");
        sql.append("WHERE CA_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = CA_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");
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

    public Map<String,Map<String,Integer>> getApprCaCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT C.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CORRECT C").append(getNolockString()).append("\n");
        sql.append("INNER JOIN CA_APPR APPR").append(getNolockString()).append("\n")
                .append("ON APPR.CASN = C.CASN AND APPR.BUSINESS_UNIT = C.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (C.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND C.CA_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CA_APPR APPR2").append(getNolockString()).append("\n")
                .append("WHERE APPR2.CASN = APPR.CASN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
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
        sql.append("FROM CH_IDENTIFICATION").append(getNolockString()).append("\n");
        sql.append("WHERE CH_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = CH_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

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
        sql.append("FROM CH_IDENTIFICATION C").append(getNolockString()).append("\n");
        sql.append("INNER JOIN CH_APPR APPR").append(getNolockString()).append("\n")
                .append("ON APPR.CHSN = C.CHSN AND APPR.BUSINESS_UNIT = C.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (C.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND C.CH_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CH_APPR APPR2").append(getNolockString()).append("\n")
                .append("WHERE APPR2.CHSN = APPR.CHSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY C.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedCHCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedAmCounts(Session session, List<String> assignTO) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, ASSIGNED_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM AM_RECORD").append(getNolockString()).append("\n");
        sql.append("WHERE ASSIGNED_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignTOList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = ASSIGNED_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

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
        sql.append("FROM DM_DOCUMENT").append(getNolockString()).append("\n");
        sql.append("WHERE WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");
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
        sql.append("FROM DM_DOCUMENT DM").append(getNolockString()).append("\n");
        sql.append("INNER JOIN DM_APPR APPR").append(getNolockString()).append("\n")
                .append("ON APPR.DMSN = DM.DMSN AND APPR.BUSINESS_UNIT = DM.BUSINESS_UNIT AND APPR.DOC_REV = DM.DOC_REV \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (APPR.APPROVED_BY IS NULL OR APPR.APPROVED_BY = '') \n");
        sql.append("AND (DM.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND DM.DM_STATUS = 'WA' \n");
        sql.append("GROUP BY DM.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedDmCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;

    }

    public Map<String,Map<String,Integer>> getAssignedApqCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, APQ_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM APQ_RECORD").append(getNolockString()).append("\n");
        sql.append("WHERE APQ_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = APQ_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getApprAPQCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT AR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM APQ_RECORD AR").append(getNolockString()).append("\n");
        sql.append("INNER JOIN APQ_APPR APPR").append(getNolockString()).append("\n")
                .append("ON APPR.APQSN = AR.APQSN AND APPR.BUSINESS_UNIT = AR.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (AR.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND AR.APQ_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM APQ_APPR APPR2").append(getNolockString()).append("\n")
                .append("WHERE APPR2.APQSN = APPR.APQSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY AR.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedApqCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToApqTaskCounts(Session session, List<String> assignTo) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT APQ_RECORD.BUSINESS_UNIT, APQ_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM APQ_RECORD").append(getNolockString()).append("\n");
        sql.append("INNER JOIN (SELECT DISTINCT APQSN, BUSINESS_UNIT, ASSIGN_TO FROM APQ_TASK_PLAN").append(getNolockString()).append("\n")
                .append("WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')) APQ_TASK_PLAN " +
                "ON APQ_RECORD.APQSN = APQ_TASK_PLAN.APQSN AND APQ_RECORD.BUSINESS_UNIT = APQ_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE APQ_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
            sql.append("AND (APQ_RECORD.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                    .append("WHERE LOGINID = APQ_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getAssignedRskCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, RSK_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM RSK_RECORD").append(getNolockString()).append("\n");
        sql.append("WHERE RSK_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = RSK_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getApprRskCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT RR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM RSK_RECORD RR").append(getNolockString()).append("\n");
        sql.append("INNER JOIN RSK_APPR APPR").append(getNolockString()).append("\n")
                .append("ON APPR.RSKSN = RR.RSKSN AND APPR.BUSINESS_UNIT = RR.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (RR.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND RR.RSK_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM RSK_APPR APPR2").append(getNolockString()).append("\n")
                .append("WHERE APPR2.RSKSN = APPR.RSKSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY RR.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedRskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToRskTaskCounts(Session session, List<String> assignTo) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT RSK_RECORD.BUSINESS_UNIT, RSK_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM RSK_RECORD").append(getNolockString()).append("\n");
        sql.append("INNER JOIN (SELECT DISTINCT RSKSN, BUSINESS_UNIT, ASSIGN_TO FROM RSK_TASK_PLAN").append(getNolockString()).append("\n")
                .append("WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')) RSK_TASK_PLAN " +
                "ON RSK_RECORD.RSKSN = RSK_TASK_PLAN.RSKSN AND RSK_RECORD.BUSINESS_UNIT = RSK_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE RSK_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");

        sql.append("AND (RSK_RECORD.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = RSK_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getAssignedFmeCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, FME_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM FME_RECORD").append(getNolockString()).append("\n");
        sql.append("WHERE FME_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = FME_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getApprFmeCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT FR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM FME_RECORD FR").append(getNolockString()).append("\n");
        sql.append("INNER JOIN FME_APPR APPR").append(getNolockString()).append("\n")
                .append("ON APPR.FMESN = FR.FMESN AND APPR.BUSINESS_UNIT = FR.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (FR.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND FR.FME_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM FME_APPR APPR2").append(getNolockString()).append("\n")
                .append("WHERE APPR2.FMESN = APPR.FMESN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY FR.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedFmeCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToFmeTaskCounts(Session session, List<String> assignTo) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT FME_RECORD.BUSINESS_UNIT, FME_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM FME_RECORD").append(getNolockString()).append("\n");
        sql.append("INNER JOIN (SELECT DISTINCT FMESN, BUSINESS_UNIT, ASSIGN_TO FROM FME_TASK_PLAN").append(getNolockString()).append("\n")
                .append("WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')) FME_TASK_PLAN " +
                "ON FME_RECORD.FMESN = FME_TASK_PLAN.FMESN AND FME_RECORD.BUSINESS_UNIT = FME_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE FME_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append("AND (FME_RECORD.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = FME_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getAssignedCmCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT BUSINESS_UNIT, CM_WHO_RESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CM_RECORD").append(getNolockString()).append("\n");
        sql.append("WHERE CM_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = CM_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getApprCmCounts(Session session, List<String> whoResp) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT RE.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CM_RECORD RE").append(getNolockString()).append("\n");
        sql.append("INNER JOIN CM_APPR APPR").append(getNolockString()).append("\n")
                .append("ON APPR.CMSN = RE.CMSN AND APPR.BUSINESS_UNIT = RE.BUSINESS_UNIT \n");
        sql.append("WHERE APPR.PRESP");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :whoRespList ) \n");
        sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
        sql.append("AND (RE.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE AC_IDS_BUM.LOGINID = APPR.PRESP AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T') ) \n");
        sql.append("AND RE.CM_STATUS = 'WA' \n");
        sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CM_APPR APPR2").append(getNolockString()).append("\n")
                .append("WHERE APPR2.CMSN = APPR.CMSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
        sql.append("GROUP BY RE.BUSINESS_UNIT, APPR.PRESP ");

        LOGGER.debug("getAssignedCmCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("whoRespList", whoResp);
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getAssignedToCmTaskCounts(Session session, List<String> assignTo) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT CM_RECORD.BUSINESS_UNIT, CM_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CM_RECORD").append(getNolockString()).append("\n");
        sql.append("INNER JOIN (SELECT DISTINCT CMSN, BUSINESS_UNIT, ASSIGN_TO FROM CM_TASK_PLAN").append(getNolockString()).append("\n")
                .append("WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')) CM_TASK_PLAN " +
                "ON CM_RECORD.CMSN = CM_TASK_PLAN.CMSN AND CM_RECORD.BUSINESS_UNIT = CM_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE CM_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append("AND (CM_RECORD.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = CM_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getAssignedToNcTaskCounts(Session session, List<String> assignTo) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT NONCONFORM.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM NONCONFORM").append(getNolockString()).append("\n");
        sql.append("INNER JOIN NC_TASK_PLAN").append(getNolockString()).append("\n")
                .append("ON NONCONFORM.NCSN = NC_TASK_PLAN.NCSN AND NONCONFORM.BUSINESS_UNIT = NC_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE NC_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append("AND (NC_TASK_PLAN.TASK_COMPLETE = 'F') \n");

        sql.append("AND (NONCONFORM.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = NC_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getAssignedToCaTaskCounts(Session session, List<String> assignTo) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT CORRECT.BUSINESS_UNIT, CA_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CORRECT").append(getNolockString()).append("\n");
        sql.append("INNER JOIN CA_TASK_PLAN").append(getNolockString()).append("\n")
                .append("ON CORRECT.CASN = CA_TASK_PLAN.CASN AND CORRECT.BUSINESS_UNIT = CA_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE CA_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append("AND (CA_TASK_PLAN.VERIFIED_BY IS NULL OR CA_TASK_PLAN.VERIFIED_BY = '') \n");
        sql.append("AND (CORRECT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append("WHERE LOGINID = CA_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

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
        sql.append("FROM DM_DOCUMENT").append(getNolockString()).append("\n");
        sql.append("INNER JOIN G_TASK_PLAN").append(getNolockString()).append("\n")
                .append("ON DM_DOCUMENT.DMSN = G_TASK_PLAN.SN AND DM_DOCUMENT.BUSINESS_UNIT = G_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE G_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        sql.append("AND (G_TASK_PLAN.VERIFIED_BY IS NULL OR G_TASK_PLAN.VERIFIED_BY = '') \n");
        sql.append("AND (DM_DOCUMENT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                .append( "WHERE LOGINID = G_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");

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

    public Map<String,Map<String,Integer>> getActionItemCounts(Session session, List<String> assignTo, boolean actionItemForApprGroup) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT ai.BUSINESS_UNIT, ai.ASSIGNED_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM ACTION_ITEM ai").append(getNolockString()).append("\n");
        sql.append("INNER JOIN (\n");
        sql.append("    SELECT WORK_ORDER, \n");
        sql.append("    ACTION_ITEM_NUMBER, \n");
        sql.append("    BUSINESS_UNIT, \n");
        sql.append("    MAX(REVISION) REVISION\n");
        sql.append("    FROM ACTION_ITEM").append(getNolockString()).append("\n");
        sql.append("    GROUP BY  \n");
        sql.append("       WORK_ORDER,\n");
        sql.append("       ACTION_ITEM_NUMBER,\n");
        sql.append("          BUSINESS_UNIT \n");
        sql.append("    ) ai2\n");
        sql.append("    ON ai2.ACTION_ITEM_NUMBER = ai.ACTION_ITEM_NUMBER \n");
        sql.append("    AND ai2.BUSINESS_UNIT = ai.BUSINESS_UNIT \n");
        sql.append("    AND ai2.REVISION = ai.REVISION ");
        sql.append(" INNER JOIN G_WORK_ORDERS gwo").append(getNolockString()).append("\n");
        sql.append(" 	ON gwo.WORK_ORDER = ai.WORK_ORDER \n");
        sql.append(" 	AND gwo.BUSINESS_UNIT = ai.BUSINESS_UNIT \n");
        sql.append("WHERE ai.R_STATUS = 'A'\n");
        sql.append("AND gwo.R_STATUS = 'A'\n");
        sql.append("AND ai.STATUS <> 'CLS'\n");
        sql.append("AND ai.ASSIGNED_TO ");

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :assignToList ) \n");
        if (actionItemForApprGroup) {
            sql.append("AND (ai.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM G_APPR_GROUPS").append(getNolockString()).append("\n")
                    .append("WHERE APPROVAL_GROUP = ai.ASSIGNED_TO) ) \n");
        } else {
            sql.append("AND (ai.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM").append(getNolockString()).append("\n")
                    .append("WHERE LOGINID = ai.ASSIGNED_TO AND ALLOW_BU_ACCESS = 'T') ) \n");
        }
        sql.append("GROUP BY ai.BUSINESS_UNIT, ai.ASSIGNED_TO ");

        LOGGER.debug("getAssignedToCmTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignToList", assignTo);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

}
