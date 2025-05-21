// LINT_TAG F7D3683BD9C2D71B23B5C4AA09FA4A4F205ED816F7834215F8663B6F2C0FE397
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrderCallBoard;
import com.tiptech.tipqadatamodel.dto.DashboardCallBoardCountDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Repository(value = "GDashboardApprovalGroupUsersDAO")
public class GDashboardApprovalGroupUsersDAO extends GDashboardDAO {

    public Map<String, Map<String, Integer>> getApprovalGroupNCCounts(Session session, List<String> approvers, String businessUnit, List<String> ncTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (ncTypes != null && !ncTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM NONCONFORM N").append(getNolockString()).append("\n");
            sql.append("INNER JOIN NC_APPR APPR").append(getNolockString()).append("\n")
                    .append("ON APPR.NCSN = N.NCSN AND APPR.BUSINESS_UNIT = N.BUSINESS_UNIT \n");
            sql.append("WHERE APPR.PRESP " );
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append("IN ( :approvers ) \n");
            sql.append("AND N.NC_TYPE IN ( :typeList ) \n");
            sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");
            sql.append("AND N.BUSINESS_UNIT = (:bu) \n");
            sql.append("AND N.NC_STATUS = 'WA' \n");
            sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM NC_APPR APPR2").append(getNolockString()).append("\n")
                    .append("WHERE APPR2.NCSN = APPR.NCSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
            sql.append("GROUP BY N.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getApprovalGroupNCCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            query.setParameter("bu", businessUnit);


            query.setParameterList("typeList", ncTypes);

            List<Object[]> queryResult = query.list();

            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupNCAssignedCounts(Session session, List<String> approvers, String businessUnit, List<String> ncTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (ncTypes != null && !ncTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT N.BUSINESS_UNIT, n.NC_WHO_RESP, COUNT(1) AS TOTCNT  \n");
            sql.append("FROM NONCONFORM N").append(getNolockString()).append("\n");
            sql.append("WHERE N.NC_WHO_RESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" IN ( :approvers ) \n");
            sql.append("AND N.NC_TYPE IN ( :typeList )  \n");
            sql.append("AND N.BUSINESS_UNIT = (:bu)\n");
            sql.append("AND (N.NC_STATUS <> 'VD') \n");
            sql.append("AND (N.NC_STATUS <> 'CLS') \n");
            sql.append("GROUP BY N.BUSINESS_UNIT, n.NC_WHO_RESP \n");

            LOGGER.debug("getApprovalGroupNCCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            query.setParameter("bu", businessUnit);


            query.setParameterList("typeList", ncTypes);

            List<Object[]> queryResult = query.list();

            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupNcTaskCounts(Session session, List<String> assignTo, String businessUnit) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT NONCONFORM.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM NONCONFORM").append(getNolockString()).append("\n");
        sql.append("INNER JOIN NC_TASK_PLAN").append(getNolockString()).append("\n")
                .append("ON NONCONFORM.NCSN = NC_TASK_PLAN.NCSN AND NONCONFORM.BUSINESS_UNIT = NC_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE NC_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :logs ) \n");
        sql.append("AND (NC_TASK_PLAN.TASK_COMPLETE = 'F') \n");

        sql.append("AND (NONCONFORM.BUSINESS_UNIT = (:bu)) \n");

        sql.append("AND (NONCONFORM.NC_STATUS <> 'VD') \n");
        sql.append("AND (NONCONFORM.NC_STATUS <> 'CLS') \n");

        sql.append("GROUP BY NONCONFORM.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getNcTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", assignTo);

        query.setParameter("bu", businessUnit);

        List<Object[]> queryResult = query.list();
        Map<String, Map<String, Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupCaCounts(Session session, List<String> approvers, String businessUnit, List<String> caTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (caTypes != null && !caTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM CORRECT N").append(getNolockString()).append("\n");
            sql.append("INNER JOIN CA_APPR APPR").append(getNolockString()).append("\n")
                    .append("ON APPR.CASN = N.CASN AND APPR.BUSINESS_UNIT = N.BUSINESS_UNIT \n");
            sql.append("WHERE APPR.PRESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" IN ( :approvers ) \n");
            sql.append("AND N.CA_TYPE IN ( :typeList ) \n");

            sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");


            sql.append("AND N.BUSINESS_UNIT = (:bu) \n");


            sql.append("AND N.CA_STATUS = 'WA' \n");
            sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CA_APPR APPR2").append(getNolockString()).append("\n")
                    .append("WHERE APPR2.CASN = APPR.CASN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");

            sql.append("GROUP BY N.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getCaCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            if (caTypes != null) {
                query.setParameterList("typeList", caTypes);
            }

            query.setParameter("bu", businessUnit);

            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupCaAssignedCounts(Session session, List<String> approvers, String businessUnit, List<String> caTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (caTypes != null && !caTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT C.BUSINESS_UNIT, C.CA_WHO_RESP, COUNT(1) AS TOTCNT  \n");
            sql.append("FROM CORRECT C").append(getNolockString()).append("\n");
            sql.append("WHERE C.CA_WHO_RESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" IN ( :approvers ) \n");
            sql.append("AND C.CA_TYPE IN ( :typeList )  \n");
            sql.append("AND C.BUSINESS_UNIT = (:bu)\n");
            sql.append("AND (C.CA_STATUS <> 'VD') \n");
            sql.append("AND (C.CA_STATUS <> 'CLS') \n");
            sql.append("GROUP BY C.BUSINESS_UNIT, C.CA_WHO_RESP \n");

            LOGGER.debug("getApprovalGroupCaCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            query.setParameter("bu", businessUnit);


            query.setParameterList("typeList", caTypes);

            List<Object[]> queryResult = query.list();

            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupCaTaskCounts(Session session, List<String> assignTo, String businessUnit) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT CORRECT.BUSINESS_UNIT, CA_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CORRECT").append(getNolockString()).append("\n");
        sql.append("INNER JOIN CA_TASK_PLAN").append(getNolockString()).append("\n")
                .append("ON CORRECT.CASN = CA_TASK_PLAN.CASN AND CORRECT.BUSINESS_UNIT = CA_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE CA_TASK_PLAN.ASSIGN_TO ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :logs ) \n");
        sql.append("AND (CA_TASK_PLAN.VERIFIED_BY IS NULL OR CA_TASK_PLAN.VERIFIED_BY = '') \n");

        sql.append("AND CORRECT.BUSINESS_UNIT = ( :bu ) \n"); //CORRECT / CA Task Plan

        sql.append("AND (CORRECT.CA_STATUS <> 'VD') \n");
        sql.append("AND (CORRECT.CA_STATUS <> 'CLS') \n");

        sql.append("GROUP BY CORRECT.BUSINESS_UNIT, CA_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getApprovalGroupCaTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", assignTo);

        query.setParameter("bu", businessUnit);


        List<Object[]> queryResult = query.list();
        Map<String, Map<String, Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getApprovalGroupDMTaskCounts(Session session, List<String> assignTo, String businessUnit) {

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
        sql.append("AND DM_DOCUMENT.BUSINESS_UNIT = ( :bu ) \n");

        sql.append("AND (DM_DOCUMENT.DM_STATUS <> 'VD') \n");
        sql.append("AND (DM_DOCUMENT.DM_STATUS <> 'CLS') \n");

        sql.append("GROUP BY DM_DOCUMENT.BUSINESS_UNIT, G_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getApprovalGroupDMTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("assignToList", assignTo);
        query.setParameter("bu", businessUnit);

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupChCounts(Session session, List<String> approvers, String businessUnit, List<String> chTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (chTypes != null && !chTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM CH_IDENTIFICATION N").append(getNolockString()).append("\n");
            sql.append("INNER JOIN CH_APPR APPR").append(getNolockString()).append("\n")
                    .append("ON APPR.CHSN = N.CHSN AND APPR.BUSINESS_UNIT = N.BUSINESS_UNIT \n");
            sql.append("WHERE \n");
            sql.append(" N.CH_TYPE IN ( :typeList ) \n");

            if (approvers != null && !approvers.isEmpty()) {
                sql.append(" AND APPR.PRESP ");
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
                }
                sql.append(" IN ( :approvers ) \n");
            }
            sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");


            sql.append("AND N.BUSINESS_UNIT = (:bu) \n");


            sql.append("AND N.CH_STATUS = 'WA' \n");
            sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CH_APPR APPR2").append(getNolockString()).append("\n")
                    .append("WHERE APPR2.CHSN = APPR.CHSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
            sql.append("GROUP BY N.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getChCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());

            if (approvers != null && !approvers.isEmpty()) {
                query.setParameterList("approvers", approvers);
            }

            query.setParameter("bu", businessUnit);

            if (chTypes != null && !chTypes.isEmpty()) {
                query.setParameterList("typeList", chTypes);
            }
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupChAssignedCounts(Session session, List<String> approvers, String businessUnit, List<String> chTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (chTypes != null && !chTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT C.BUSINESS_UNIT, C.CH_WHO_RESP, COUNT(1) AS TOTCNT  \n");
            sql.append("FROM CH_IDENTIFICATION C").append(getNolockString()).append("\n");
            sql.append("WHERE C.CH_WHO_RESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" IN ( :approvers ) \n");
            sql.append("AND C.CH_TYPE IN ( :typeList )  \n");
            sql.append("AND C.BUSINESS_UNIT = (:bu)\n");
            sql.append("AND (C.CH_STATUS <> 'VD') \n");
            sql.append("AND (C.CH_STATUS <> 'CLS') \n");
            sql.append("GROUP BY C.BUSINESS_UNIT, C.CH_WHO_RESP \n");

            LOGGER.debug("getApprovalGroupChCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            query.setParameter("bu", businessUnit);


            query.setParameterList("typeList", chTypes);

            List<Object[]> queryResult = query.list();

            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupAmCounts(Session session, List<String> assignTO, String businessUnit,
                                                                      List<String> amTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (amTypes != null && !amTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT BUSINESS_UNIT, ASSIGNED_TO, COUNT(1) AS TOTCNT \n");
            sql.append("FROM AM_RECORD").append(getNolockString()).append("\n");
            sql.append("WHERE ASSIGNED_TO ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" IN ( :logs ) \n");

            sql.append("AND (BUSINESS_UNIT = (:bu)) \n");

            sql.append("AND (R_STATUS = 'A') \n");
            sql.append(" AND AUDIT_TYPE IN ( :typeList ) \n");
            sql.append("AND (AUDIT_STATUS <> 'C') \n");

            sql.append("GROUP BY BUSINESS_UNIT, ASSIGNED_TO ");

            LOGGER.debug("getAmCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("logs", assignTO);

            query.setParameter("bu", businessUnit);

            query.setParameterList("typeList", amTypes);
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupDmCounts(Session session, List<String> approvers, String businessUnit,
                                                                      List<String> dmTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (dmTypes != null && !dmTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM DM_DOCUMENT N").append(getNolockString()).append("\n");
            sql.append("INNER JOIN DM_APPR APPR").append(getNolockString()).append("\n")
                    .append("ON APPR.DMSN = N.DMSN AND APPR.BUSINESS_UNIT = N.BUSINESS_UNIT AND APPR.DOC_REV = N.DOC_REV \n");
            sql.append("WHERE APPR.PRESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append("COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append("IN ( :approvers ) \n");
            sql.append("AND N.DM_TYPE_CODE IN ( :typeList ) \n");
            sql.append("AND (APPR.APPROVED_BY IS NULL OR APPR.APPROVED_BY = '') \n");


            sql.append("AND N.BUSINESS_UNIT = (:bu) \n");


            sql.append("AND N.DM_STATUS = 'WA' \n");
            sql.append("GROUP BY N.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getDmCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);

            query.setParameter("bu", businessUnit);


            query.setParameterList("typeList", dmTypes);
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupDmAssignedCounts(Session session, List<String> approvers, String businessUnit,
                                                                              List<String> dmTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (dmTypes != null && !dmTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT DD.BUSINESS_UNIT, DD.WHO_RESP, COUNT(1) AS TOTCNT  \n");
            sql.append("FROM DM_DOCUMENT DD").append(getNolockString()).append("\n");
            sql.append("WHERE DD.WHO_RESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" IN ( :approvers ) \n");
            sql.append("AND DD.DM_TYPE_CODE IN ( :typeList )  \n");
            sql.append("AND DD.BUSINESS_UNIT = (:bu)\n");
            sql.append("AND (DD.DM_STATUS <> 'VD') \n");
            sql.append("AND (DD.DM_STATUS <> 'CLS') \n");
            sql.append("GROUP BY DD.BUSINESS_UNIT, DD.WHO_RESP \n");

            LOGGER.debug("getApprovalGroupDmCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            query.setParameter("bu", businessUnit);


            query.setParameterList("typeList", dmTypes);

            List<Object[]> queryResult = query.list();

            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupRiCriteriaCounts(Session session, List<String> logins, String businessUnit) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT RI_CRITERIA.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID, COUNT (1) AS TOTCNT \n");
        sql.append("FROM RI_CRITERIA").append(getNolockString()).append("\n");
        sql.append("INNER JOIN RI_SETUP").append(getNolockString()).append("\n")
                .append("ON RI_CRITERIA.BUSINESS_UNIT = RI_SETUP.BUSINESS_UNIT AND  \n");
        sql.append("      RI_SETUP.RISETUP_SN = (SELECT MAX (RISETUP_SN) FROM RI_SETUP").append(getNolockString()).append("\n")
                .append("WHERE BUSINESS_UNIT = RI_CRITERIA.BUSINESS_UNIT) AND \n");
        sql.append("      RI_SETUP.REQ_CRIT_APPROVAL = 'T' \n");
        sql.append("INNER JOIN G_SEC_TO_APPR_GRP").append(getNolockString()).append("\n")
                .append("ON G_SEC_TO_APPR_GRP.APPROVAL_GROUP = RI_SETUP.APPROVAL_GROUP AND \n");
        sql.append("      G_SEC_TO_APPR_GRP.BUSINESS_UNIT = RI_CRITERIA.BUSINESS_UNIT \n");
        sql.append("INNER JOIN AC_ID_SECGRP_REL").append(getNolockString()).append("\n")
                .append("ON AC_ID_SECGRP_REL.SECURITY_GROUP = G_SEC_TO_APPR_GRP.SECURITY_GROUP AND \n");
        sql.append("      AC_ID_SECGRP_REL.BUSINESS_UNIT = RI_CRITERIA.BUSINESS_UNIT \n");
        sql.append("WHERE RI_CRITERIA.CRIT_STATUS = 'W' \n");
        sql.append("AND RI_CRITERIA.R_STATUS = 'A' \n");
        sql.append("AND AC_ID_SECGRP_REL.LOGINID ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :logs )  \n");

        sql.append("AND RI_CRITERIA.BUSINESS_UNIT = (:bu) \n");

        sql.append("GROUP BY RI_CRITERIA.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");

        LOGGER.debug("getRiCriteriaCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", logins);

        query.setParameter("bu", businessUnit);

        List<Object[]> queryResult = query.list();
        Map<String, Map<String, Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupRiCommCritCounts(Session session, List<String> logins, String businessUnit) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT RI_COMM_CRIT.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID, COUNT (1) AS TOTCNT \n");
        sql.append("FROM RI_COMM_CRIT").append(getNolockString()).append("\n");
        sql.append("INNER JOIN RI_SETUP").append(getNolockString()).append("\n")
                .append("ON RI_COMM_CRIT.BUSINESS_UNIT = RI_SETUP.BUSINESS_UNIT AND  \n");
        sql.append("      RI_SETUP.RISETUP_SN = (SELECT MAX (RISETUP_SN) FROM RI_SETUP").append(getNolockString()).append("\n")
                .append("WHERE BUSINESS_UNIT = RI_COMM_CRIT.BUSINESS_UNIT) AND \n");
        sql.append("      RI_SETUP.REQ_CRIT_APPROVAL = 'T' \n");
        sql.append("INNER JOIN G_SEC_TO_APPR_GRP").append(getNolockString()).append("\n")
                .append("ON G_SEC_TO_APPR_GRP.APPROVAL_GROUP = RI_SETUP.APPROVAL_GROUP AND \n");
        sql.append("      G_SEC_TO_APPR_GRP.BUSINESS_UNIT = RI_COMM_CRIT.BUSINESS_UNIT \n");
        sql.append("INNER JOIN AC_ID_SECGRP_REL").append(getNolockString()).append("\n")
                .append("ON AC_ID_SECGRP_REL.SECURITY_GROUP = G_SEC_TO_APPR_GRP.SECURITY_GROUP AND \n");
        sql.append("      AC_ID_SECGRP_REL.BUSINESS_UNIT = RI_COMM_CRIT.BUSINESS_UNIT \n");
        sql.append("WHERE RI_COMM_CRIT.CRIT_STATUS = 'W' \n");
        sql.append("AND AC_ID_SECGRP_REL.LOGINID ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :logs )  \n");

        sql.append("AND RI_COMM_CRIT.BUSINESS_UNIT = (:bu) \n");

        sql.append("GROUP BY RI_COMM_CRIT.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");

        LOGGER.debug("getRiCommCritCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", logins);

        query.setParameter("bu", businessUnit);

        List<Object[]> queryResult = query.list();
        Map<String, Map<String, Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupIpCriteriaCounts(Session session, List<String> logins, String businessUnit) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT IP_CRITERIA.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID, COUNT (1) AS TOTCNT \n");
        sql.append("FROM IP_CRITERIA").append(getNolockString()).append("\n");
        sql.append("INNER JOIN IP_SETUP").append(getNolockString()).append("\n")
                .append("ON IP_CRITERIA.BUSINESS_UNIT = IP_SETUP.BUSINESS_UNIT AND  \n");
        sql.append("      IP_SETUP.IPSETUP_SN = (SELECT MAX (IPSETUP_SN) FROM IP_SETUP").append(getNolockString()).append("\n")
                .append("WHERE BUSINESS_UNIT = IP_CRITERIA.BUSINESS_UNIT) AND \n");
        sql.append("      IP_SETUP.REQ_CRIT_APPROVAL = 'T' \n");
        sql.append("INNER JOIN G_SEC_TO_APPR_GRP").append(getNolockString()).append("\n")
                .append("ON G_SEC_TO_APPR_GRP.APPROVAL_GROUP = IP_SETUP.APPROVAL_GROUP AND \n");
        sql.append("      G_SEC_TO_APPR_GRP.BUSINESS_UNIT = IP_CRITERIA.BUSINESS_UNIT \n");
        sql.append("INNER JOIN AC_ID_SECGRP_REL").append(getNolockString()).append("\n")
                .append("ON AC_ID_SECGRP_REL.SECURITY_GROUP = G_SEC_TO_APPR_GRP.SECURITY_GROUP AND \n");
        sql.append("      AC_ID_SECGRP_REL.BUSINESS_UNIT = IP_CRITERIA.BUSINESS_UNIT \n");
        sql.append("WHERE IP_CRITERIA.CRIT_STATUS = 'W' \n");
        sql.append("AND AC_ID_SECGRP_REL.LOGINID ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :logs )  \n");
        sql.append("AND  IP_CRITERIA.BUSINESS_UNIT = (:bu) \n");

        sql.append("GROUP BY IP_CRITERIA.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");

        LOGGER.debug("getIpCriteriaCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", logins);

        query.setParameter("bu", businessUnit);

        List<Object[]> queryResult = query.list();
        Map<String, Map<String, Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupIpCommCritCounts(Session session, List<String> logins, String businessUnit) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT IP_COMM_CRIT.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID, COUNT (1) AS TOTCNT \n");
        sql.append("FROM IP_COMM_CRIT").append(getNolockString()).append("\n");
        sql.append("INNER JOIN IP_SETUP").append(getNolockString()).append("\n")
                .append("ON IP_COMM_CRIT.BUSINESS_UNIT = IP_SETUP.BUSINESS_UNIT AND  \n");
        sql.append("      IP_SETUP.IPSETUP_SN = (SELECT MAX (IPSETUP_SN) FROM IP_SETUP").append(getNolockString()).append("\n")
                .append("WHERE BUSINESS_UNIT = IP_COMM_CRIT.BUSINESS_UNIT) AND \n");
        sql.append("      IP_SETUP.REQ_CRIT_APPROVAL = 'T' \n");
        sql.append("INNER JOIN G_SEC_TO_APPR_GRP").append(getNolockString()).append("\n")
                .append("ON G_SEC_TO_APPR_GRP.APPROVAL_GROUP = IP_SETUP.APPROVAL_GROUP AND \n");
        sql.append("      G_SEC_TO_APPR_GRP.BUSINESS_UNIT = IP_COMM_CRIT.BUSINESS_UNIT \n");
        sql.append("INNER JOIN AC_ID_SECGRP_REL").append(getNolockString()).append("\n")
                .append("ON AC_ID_SECGRP_REL.SECURITY_GROUP = G_SEC_TO_APPR_GRP.SECURITY_GROUP AND \n");
        sql.append("      AC_ID_SECGRP_REL.BUSINESS_UNIT = IP_COMM_CRIT.BUSINESS_UNIT \n");
        sql.append("WHERE IP_COMM_CRIT.CRIT_STATUS = 'W' \n");
        sql.append("AND AC_ID_SECGRP_REL.LOGINID ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :logs )  \n");
        sql.append("AND IP_COMM_CRIT.BUSINESS_UNIT = ( :bu )  \n");

        sql.append("GROUP BY IP_COMM_CRIT.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");

        LOGGER.debug("getIpCommCritCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", logins);

        query.setParameter("bu", businessUnit);

        List<Object[]> queryResult = query.list();
        Map<String, Map<String, Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupApqCounts(Session session, List<String> approvers, String businessUnit,
                                                                       List<String> apqTypes) {
        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (apqTypes != null && !apqTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT AR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM APQ_RECORD AR").append(getNolockString()).append("\n");
            sql.append("INNER JOIN APQ_APPR APPR").append(getNolockString()).append("\n")
                    .append("ON APPR.APQSN = AR.APQSN AND APPR.BUSINESS_UNIT = AR.BUSINESS_UNIT \n");
            sql.append("WHERE \n");
            sql.append(" AR.APQ_TYPE IN ( :typeList ) \n");

            if (approvers != null && !approvers.isEmpty()) {
                sql.append(" AND APPR.PRESP ");
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
                }
                sql.append(" IN ( :approvers ) \n");
            }
            sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");


            sql.append("AND AR.BUSINESS_UNIT = (:bu) \n");


            sql.append("AND AR.APQ_STATUS = 'WA' \n");
            sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM APQ_APPR APPR2").append(getNolockString()).append("\n")
                    .append("WHERE APPR2.APQSN = APPR.APQSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");

            sql.append("GROUP BY AR.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getApqCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());

            if (approvers != null && !approvers.isEmpty()) {
                query.setParameterList("approvers", approvers);
            }

            query.setParameter("bu", businessUnit);

            if (apqTypes != null && !apqTypes.isEmpty()) {
                query.setParameterList("typeList", apqTypes);
            }
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupApqAssignedCounts(Session session, List<String> approvers, String businessUnit, List<String> ApqTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (ApqTypes != null && !ApqTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT AR.BUSINESS_UNIT, AR.APQ_WHO_RESP, COUNT(1) AS TOTCNT  \n");
            sql.append("FROM APQ_RECORD AR").append(getNolockString()).append("\n");
            sql.append("WHERE AR.APQ_WHO_RESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" IN ( :approvers ) \n");
            sql.append("AND AR.APQ_TYPE IN ( :typeList )  \n");
            sql.append("AND AR.BUSINESS_UNIT = (:bu)\n");
            sql.append("AND (AR.APQ_STATUS <> 'VD') \n");
            sql.append("AND (AR.APQ_STATUS <> 'CLS') \n");
            sql.append("GROUP BY AR.BUSINESS_UNIT, AR.APQ_WHO_RESP \n");

            LOGGER.debug("getApprovalGroupApqCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            query.setParameter("bu", businessUnit);


            query.setParameterList("typeList", ApqTypes);

            List<Object[]> queryResult = query.list();

            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupApqTaskCounts(Session session, List<String> assignTo, String businessUnit) {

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
        sql.append(" IN ( :logs ) \n");

        sql.append("AND APQ_RECORD.BUSINESS_UNIT = ( :bu ) \n");

        sql.append("AND (APQ_RECORD.APQ_STATUS <> 'VD') \n");
        sql.append("AND (APQ_RECORD.APQ_STATUS <> 'CLS') \n");

        sql.append("GROUP BY APQ_RECORD.BUSINESS_UNIT, APQ_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getApqTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", assignTo);

        query.setParameter("bu", businessUnit);


        List<Object[]> queryResult = query.list();
        Map<String, Map<String, Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupCmCounts(Session session, List<String> approvers, String businessUnit, List<String> cmTypes) {
        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (cmTypes != null && !cmTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT RE.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM CM_RECORD RE").append(getNolockString()).append("\n");
            sql.append("INNER JOIN CM_APPR APPR").append(getNolockString()).append("\n")
                    .append("ON APPR.CMSN = RE.CMSN AND APPR.BUSINESS_UNIT = RE.BUSINESS_UNIT \n");
            sql.append("WHERE \n");
            sql.append(" RE.CM_TYPE IN ( :typeList ) \n");

            if (approvers != null && !approvers.isEmpty()) {
                sql.append(" AND APPR.PRESP ");
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
                }
                sql.append(" IN ( :approvers ) \n");
            }
            sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");


            sql.append("AND RE.BUSINESS_UNIT = (:bu) \n");


            sql.append("AND RE.CM_STATUS = 'WA' \n");
            sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CM_APPR APPR2").append(getNolockString()).append("\n")
                    .append("WHERE APPR2.CMSN = APPR.CMSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");

            sql.append("GROUP BY RE.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getCmCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());

            if (approvers != null && !approvers.isEmpty()) {
                query.setParameterList("approvers", approvers);
            }

            query.setParameter("bu", businessUnit);

            if (cmTypes != null && !cmTypes.isEmpty()) {
                query.setParameterList("typeList", cmTypes);
            }
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupCmAssignedCounts(Session session, List<String> approvers, String businessUnit, List<String> CmTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (CmTypes != null && !CmTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT RE.BUSINESS_UNIT, RE.CM_WHO_RESP, COUNT(1) AS TOTCNT  \n");
            sql.append("FROM CM_RECORD RE").append(getNolockString()).append("\n");
            sql.append("WHERE RE.CM_WHO_RESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" IN ( :approvers ) \n");
            sql.append("AND RE.CM_TYPE IN ( :typeList )  \n");
            sql.append("AND RE.BUSINESS_UNIT = (:bu)\n");
            sql.append("AND (RE.CM_STATUS <> 'VD') \n");
            sql.append("AND (RE.CM_STATUS <> 'CLS') \n");
            sql.append("GROUP BY RE.BUSINESS_UNIT, RE.CM_WHO_RESP \n");

            LOGGER.debug("getApprovalGroupCmCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            query.setParameter("bu", businessUnit);


            query.setParameterList("typeList", CmTypes);

            List<Object[]> queryResult = query.list();

            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupCmTaskCounts(Session session, List<String> assignTo, String businessUnit) {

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
        sql.append(" IN ( :logs ) \n");

        sql.append("AND CM_RECORD.BUSINESS_UNIT = ( :bu ) \n");

        sql.append("AND (CM_RECORD.CM_STATUS <> 'VD') \n");
        sql.append("AND (CM_RECORD.CM_STATUS <> 'CLS') \n");

        sql.append("GROUP BY CM_RECORD.BUSINESS_UNIT, CM_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getCmTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", assignTo);

        query.setParameter("bu", businessUnit);


        List<Object[]> queryResult = query.list();
        Map<String, Map<String, Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupFmeCounts(Session session, List<String> approvers, String businessUnit, List<String> fmeTypes) {
        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (fmeTypes != null && !fmeTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT FR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM FME_RECORD FR").append(getNolockString()).append("\n");
            sql.append("INNER JOIN FME_APPR APPR").append(getNolockString()).append("\n")
                    .append("ON APPR.FMESN = FR.FMESN AND APPR.BUSINESS_UNIT = FR.BUSINESS_UNIT \n");
            sql.append("WHERE \n");
            sql.append(" FR.FME_TYPE IN ( :typeList ) \n");

            if (approvers != null && !approvers.isEmpty()) {
                sql.append(" AND APPR.PRESP ");
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
                }
                sql.append(" IN ( :approvers ) \n");
            }
            sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");


            sql.append("AND FR.BUSINESS_UNIT = (:bu) \n");


            sql.append("AND FR.FME_STATUS = 'WA' \n");
            sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM FME_APPR APPR2").append(getNolockString()).append("\n")
                    .append("WHERE APPR2.FMESN = APPR.FMESN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");

            sql.append("GROUP BY FR.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getFmeCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());

            if (approvers != null && !approvers.isEmpty()) {
                query.setParameterList("approvers", approvers);
            }

            query.setParameter("bu", businessUnit);

            if (fmeTypes != null && !fmeTypes.isEmpty()) {
                query.setParameterList("typeList", fmeTypes);
            }
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;

    }

    public Map<String, Map<String, Integer>> getApprovalGroupFmeAssignedCounts(Session session, List<String> approvers, String businessUnit, List<String> FmeTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (FmeTypes != null && !FmeTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT FR.BUSINESS_UNIT, FR.FME_WHO_RESP, COUNT(1) AS TOTCNT  \n");
            sql.append("FROM FME_RECORD FR").append(getNolockString()).append("\n");
            sql.append("WHERE FR.FME_WHO_RESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" IN ( :approvers ) \n");
            sql.append("AND FR.FME_TYPE IN ( :typeList )  \n");
            sql.append("AND FR.BUSINESS_UNIT = (:bu)\n");
            sql.append("AND (FR.FME_STATUS <> 'VD') \n");
            sql.append("AND (FR.FME_STATUS <> 'CLS') \n");
            sql.append("GROUP BY FR.BUSINESS_UNIT, FR.FME_WHO_RESP \n");

            LOGGER.debug("getApprovalGroupFmeCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            query.setParameter("bu", businessUnit);


            query.setParameterList("typeList", FmeTypes);

            List<Object[]> queryResult = query.list();

            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupFmeTaskCounts(Session session, List<String> assignTo, String businessUnit) {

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
        sql.append(" IN ( :logs ) \n");

        sql.append("AND FME_RECORD.BUSINESS_UNIT = ( :bu ) \n");

        sql.append("AND (FME_RECORD.FME_STATUS <> 'VD') \n");
        sql.append("AND (FME_RECORD.FME_STATUS <> 'CLS') \n");

        sql.append("GROUP BY FME_RECORD.BUSINESS_UNIT, FME_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getFmeTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", assignTo);

        query.setParameter("bu", businessUnit);


        List<Object[]> queryResult = query.list();
        Map<String, Map<String, Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupRskCounts(Session session, List<String> approvers, String businessUnit, List<String> rskTypes) {
        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (rskTypes != null && !rskTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT RR.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM RSK_RECORD RR").append(getNolockString()).append("\n");
            sql.append("INNER JOIN RSK_APPR APPR").append(getNolockString()).append("\n")
                    .append("ON APPR.RSKSN = RR.RSKSN AND APPR.BUSINESS_UNIT = RR.BUSINESS_UNIT \n");
            sql.append("WHERE \n");
            sql.append(" RR.RSK_TYPE IN ( :typeList ) \n");

            if (approvers != null && !approvers.isEmpty()) {
                sql.append(" AND APPR.PRESP ");
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                    sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
                }
                sql.append(" IN ( :approvers ) \n");
            }
            sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");


            sql.append("AND RR.BUSINESS_UNIT = (:bu) \n");


            sql.append("AND RR.RSK_STATUS = 'WA' \n");
            sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM RSK_APPR APPR2").append(getNolockString()).append("\n")
                    .append("WHERE APPR2.RSKSN = APPR.RSKSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");

            sql.append("GROUP BY RR.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getRskCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());

            if (approvers != null && !approvers.isEmpty()) {
                query.setParameterList("approvers", approvers);
            }

            query.setParameter("bu", businessUnit);

            if (rskTypes != null && !rskTypes.isEmpty()) {
                query.setParameterList("typeList", rskTypes);
            }
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;

    }

    public Map<String, Map<String, Integer>> getApprovalGroupRskAssignedCounts(Session session, List<String> approvers, String businessUnit, List<String> rskTypes) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (rskTypes != null && !rskTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT RR.BUSINESS_UNIT, RR.RSK_WHO_RESP, COUNT(1) AS TOTCNT  \n");
            sql.append("FROM RSK_RECORD RR").append(getNolockString()).append("\n");
            sql.append("WHERE RR.RSK_WHO_RESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" IN ( :approvers ) \n");
            sql.append("AND RR.RSK_TYPE IN ( :typeList )  \n");
            sql.append("AND RR.BUSINESS_UNIT = (:bu)\n");
            sql.append("AND (RR.RSK_STATUS <> 'VD') \n");
            sql.append("AND (RR.RSK_STATUS <> 'CLS') \n");
            sql.append("GROUP BY RR.BUSINESS_UNIT, RR.RSK_WHO_RESP \n");

            LOGGER.debug("getApprovalGroupRskCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            query.setParameter("bu", businessUnit);


            query.setParameterList("typeList", rskTypes);

            List<Object[]> queryResult = query.list();

            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupRskTaskCounts(Session session, List<String> assignTo, String businessUnit) {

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
        sql.append(" IN ( :logs ) \n");

        sql.append("AND RSK_RECORD.BUSINESS_UNIT = ( :bu ) \n");

        sql.append("AND (RSK_RECORD.RSK_STATUS <> 'VD') \n");
        sql.append("AND (RSK_RECORD.RSK_STATUS <> 'CLS') \n");

        sql.append("GROUP BY RSK_RECORD.BUSINESS_UNIT, RSK_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getRskTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", assignTo);

        query.setParameter("bu", businessUnit);


        List<Object[]> queryResult = query.list();
        Map<String, Map<String, Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String, Map<String, Integer>> getApprovalGroupSfeWitnessCounts(Session session, List<String> approvalGroupList,
                                                                                 String businessUnit, List<String> businessUnitList) {
        String sql = """
            WITH MaxRouteRevSubQuery AS (
                SELECT 
                    gwoos2.WORK_ORDER, 
                    gwoos2.BUSINESS_UNIT, 
                    gwoos2.STEP_ORDER, 
                    gwoos2.STEP_ORDER_SUB, 
                    MAX(gwoos2.ROUTE_REV) ROUTE_REV
                FROM G_WORK_ORDER_OPERATION_STEPS gwoos2 %s
                GROUP BY 
                    gwoos2.WORK_ORDER, 
                    gwoos2.BUSINESS_UNIT, 
                    gwoos2.STEP_ORDER, 
                    gwoos2.STEP_ORDER_SUB
            ),
            WitnessSummary AS (
                SELECT 
                    WORK_ORDER, 
                    OPERATION_CODE, 
                    STEP_ORDER, 
                    STEP_ORDER_SUB, 
                    BUSINESS_UNIT, 
                    SUM(QUANTITY) SUM_QUANTITY
                FROM SFE_WITNESS_TRANS %s
                WHERE BUSINESS_UNIT = :businessUnit
                GROUP BY 
                    WORK_ORDER, 
                    OPERATION_CODE, 
                    STEP_ORDER, 
                    STEP_ORDER_SUB, 
                    BUSINESS_UNIT
            )
            SELECT 
                gwoos.BUSINESS_UNIT, 
                goe.APPROVAL_GROUP, 
                COUNT(1) AS TOTCNT
            FROM G_WORK_ORDER_OPERATION_STEPS gwoos %s
            INNER JOIN MaxRouteRevSubQuery gwoos3 ON 
                gwoos3.WORK_ORDER = gwoos.WORK_ORDER 
                AND gwoos3.BUSINESS_UNIT  = gwoos.BUSINESS_UNIT 
                AND gwoos3.STEP_ORDER = gwoos.STEP_ORDER 
                AND gwoos3.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB 
                AND gwoos3.ROUTE_REV = gwoos.ROUTE_REV
            INNER JOIN G_OPERATION_EXT goe %s ON 
                goe.OPERATION_CODE = gwoos.OPERATION_CODE 
                AND goe.BUSINESS_UNIT IN (:businessUnitList) 
                AND goe.REVISION = gwoos.OPCODE_REVISION
            INNER JOIN G_WORK_ORDERS gwo %s ON 
                gwo.WORK_ORDER = gwoos.WORK_ORDER 
                AND gwo.BUSINESS_UNIT = gwoos.BUSINESS_UNIT
            LEFT JOIN WitnessSummary c ON 
                c.WORK_ORDER = gwoos.WORK_ORDER 
                AND c.BUSINESS_UNIT  = gwoos.BUSINESS_UNIT  
                AND c.OPERATION_CODE   = gwoos.OPERATION_CODE   
                AND c.STEP_ORDER   = gwoos.STEP_ORDER   
                AND c.STEP_ORDER_SUB  = gwoos.STEP_ORDER_SUB  
            WHERE 
                goe.REQ_SFE_WITNESS <> 'N' 
                AND goe.APPROVAL_GROUP IN (:approvalGroupList) 
                AND gwoos.OPERATION_STATUS = 'S' 
                AND gwoos.BUSINESS_UNIT = :businessUnit 
                AND gwoos.R_STATUS = 'A' 
                AND gwo.R_STATUS = 'A' 
                AND (gwo.ORDER_QTY > c.SUM_QUANTITY 
                    OR c.SUM_QUANTITY IS NULL)
            GROUP BY 
                gwoos.BUSINESS_UNIT, 
                goe.APPROVAL_GROUP
        """;

        sql = sql.formatted(
                getNolockString(),      // For G_WORK_ORDER_OPERATION_STEPS
                getNolockString(),      // For SFE_WITNESS_TRANS
                getNolockString(),      // For G_WORK_ORDER_OPERATION_STEPS
                getNolockString(),      // For G_OPERATION_EXT
                getNolockString()       // For G_WORK_ORDERS
        );

        NativeQuery query = session.createNativeQuery(sql);
        query.setParameterList("approvalGroupList", approvalGroupList);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResult = query.list();
        return objListToMap(queryResult);
    }

    @Transactional
    public List<GWorkOrderCallBoard> getActiveCallBoardRecordsByWorkOrder(String workOrder, String businessUnit, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        session = session == null ? sessionFactory.getCurrentSession() : session;
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        List<GWorkOrderCallBoard> gWorkOrderCallBoardList = queryList(GWorkOrderCallBoard.class, conditions, session);
        return gWorkOrderCallBoardList;
    }

    @Transactional
    public List<GWorkOrderCallBoard> getActiveCallBoardRecordsByWorkOrderAndStep(String workOrder, String businessUnit,
                                                                                 long stepOrder, long stepOrderSub,
                                                                                 Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        session = session == null ? sessionFactory.getCurrentSession() : session;
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        List<GWorkOrderCallBoard> gWorkOrderCallBoardList = queryList(GWorkOrderCallBoard.class, conditions, session);
        return gWorkOrderCallBoardList;
    }

    @Transactional
    public List<GWorkOrderCallBoard> getActiveCallBoardRecordsByApprovalGroup(String approvalGrp, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGrp));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        List<GWorkOrderCallBoard> gWorkOrderCallBoardList = queryList(GWorkOrderCallBoard.class, conditions);
        return gWorkOrderCallBoardList;
    }

    @Transactional
    public List<GWorkOrderCallBoard> getActiveCallBoardRecordsByOperationCodeAndApprGrp(String operationCode, String businessUnit, String approvalGroup) {
        List<GWorkOrderCallBoard> workOrderCallBoards = new ArrayList<>();
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT gwocb.G_WORK_ORDER_CALL_BOARD_PK, gwocb.WORK_ORDER, gwocb.APPROVAL_GROUP, \n");
        sql.append(" gwocb.DATE_ADDED, gwocb.BUSINESS_UNIT, gwocb.R_STATUS, gwocb.STEP_ORDER, gwocb.STEP_ORDER_SUB \n");
        sql.append(" FROM G_WORK_ORDER_CALL_BOARD gwocb  \n");
        sql.append(" INNER JOIN ( \n");
        sql.append(" 	SELECT gwoos1.WORK_ORDER, gwoos1.STEP_ORDER, gwoos1.STEP_ORDER_SUB FROM G_WORK_ORDER_OPERATION_STEPS gwoos1 \n");
        sql.append(" 	WHERE gwoos1.STEP_SN IN ( \n");
        sql.append(" 		SELECT MAX(gwoos2.STEP_SN) FROM G_WORK_ORDER_OPERATION_STEPS gwoos2 \n");
        sql.append(" 	 	WHERE gwoos2.OPERATION_CODE = :operationCode \n");
        sql.append(" 	 	AND gwoos2.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" 	 	GROUP BY gwoos2.GROUP_ID \n");
        sql.append(" 	 ) \n");
        sql.append(" 	AND gwoos1.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" 	AND gwoos1.R_STATUS = 'A' \n");
        sql.append(" 	AND gwoos1.LAUNCH_EXTERNAL_TYPE in ('I', 'S') \n");
        sql.append(" ) opStep \n");
        sql.append(" ON gwocb.WORK_ORDER = opStep.WORK_ORDER \n");
        sql.append(" AND gwocb.STEP_ORDER = opStep.STEP_ORDER  \n");
        sql.append(" AND gwocb.STEP_ORDER_SUB = opStep.STEP_ORDER_SUB \n");
        sql.append(" AND gwocb.APPROVAL_GROUP = :approvalGroup \n");

        LOGGER.debug("getApprovalGroupFmeCounts: " + sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery<Object[]> query = session.createNativeQuery(sql.toString());
        query.setParameter("operationCode", operationCode);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("approvalGroup", approvalGroup);

        List<Object[]> items = query.list();
        for (Object[] element : items) {
            GWorkOrderCallBoard record = setValuesWorkOrderCallBoard(element);
            workOrderCallBoards.add(record);
        }
        return workOrderCallBoards;
    }

    private GWorkOrderCallBoard setValuesWorkOrderCallBoard(Object[] element) {
        GWorkOrderCallBoard record = new GWorkOrderCallBoard();
        int index = 0;
        record.setgWorkOrderCallBoardPk(((Number) element[index++]).longValue());
        record.setWorkOrder((String) element[index++]);
        record.setApprovalGroup((String) element[index++]);
        record.setDateAdded((Date) element[index++]);
        record.setBusinessUnit((String) element[index++]);
        record.setrStatus((String) element[index++]);
        record.setStepOrder(((Number) element[index++]).longValue());
        record.setStepOrderSub(((Number) element[index]).longValue());
        return record;
    }


    public Map<String, DashboardCallBoardCountDTO> getApprovalGroupCallBoardCount(Session session, List<String> approvalGroups,
                                                                           String businessUnit) {

        Map<String, DashboardCallBoardCountDTO> result = new HashMap<>();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT BUSINESS_UNIT, APPROVAL_GROUP, COUNT(1) AS TOTCNT  \n");
        sql.append("FROM G_WORK_ORDER_CALL_BOARD").append(getNolockString()).append("\n");
        sql.append("WHERE APPROVAL_GROUP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" IN ( :approvalGroups ) \n");
        sql.append("AND BUSINESS_UNIT = (:businessUnit)\n");
        sql.append("AND R_STATUS = 'A'\n");
        sql.append("GROUP BY BUSINESS_UNIT, APPROVAL_GROUP \n");

        LOGGER.debug("getApprovalGroupFmeCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("approvalGroups", approvalGroups);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResult = query.list();

        for (Object[] element : queryResult) {
            DashboardCallBoardCountDTO record = new DashboardCallBoardCountDTO(element);
            result.put(record.getApprovalGroup(), record);
        }
        return result;
    }
}
