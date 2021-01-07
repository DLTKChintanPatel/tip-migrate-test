// LINT_TAG 356A0E15D3A499A8CAAEF6CA6EDFC641E1E9496A341F0B54FE4ABC95897448FA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Paul
 */
@Repository(value = "GDashboardDAO")
public class GDashboardDAO {
    
    final static Logger LOGGER = LogManager.getLogger(GDashboardDAO.class);
    
    private Map<String,Map<String,Integer>> objListToMap(List<Object[]> olist) {
        Map<String,Map<String,Integer>> result = new HashMap<>();
        if(olist != null && !olist.isEmpty()) {
            for(Object[] item : olist) {
                String bu = (String)item[0];
                String log = (String)item[1];
                Integer val = ((Number)item[2]).intValue();
                Map<String,Integer> buMap = result.get(bu);
                if(buMap == null) {
                    buMap = new HashMap<>();
                    result.put(bu, buMap);
                }
                buMap.put(log, val);
            }
        }
        return result;
    }

    public Map<String,Map<String,Integer>> getNcCounts(Session session, List<String> whoResp, List<String> ncTypes) {
        return getNcCounts(session, whoResp, null, ncTypes, false);
    }

    public Map<String,Map<String,Integer>> getNcCounts(Session session, List<String> approvers, String businessUnit, List<String> ncTypes, boolean isApprovalGroup) {

        Map<String,Map<String,Integer>> result = new HashMap<>();
        if (ncTypes != null && !ncTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM NONCONFORM N \n");
            sql.append("INNER JOIN NC_APPR APPR ON APPR.NCSN = N.NCSN AND APPR.BUSINESS_UNIT = N.BUSINESS_UNIT \n");
            sql.append("WHERE APPR.PRESP IN ( :approvers ) \n");


            sql.append("AND N.NC_TYPE IN ( :typeList ) \n");

            sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");

            if (!isApprovalGroup) {
                sql.append("AND (N.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID IN ( :approvers ) AND ALLOW_BU_ACCESS = 'T') ) \n");
            } else {
                sql.append("AND N.BUSINESS_UNIT = (:bu) \n");
            }

            sql.append("AND N.NC_STATUS = 'WA' \n");
            sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM NC_APPR APPR2 WHERE APPR2.NCSN = APPR.NCSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
            sql.append("GROUP BY N.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getNcCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            if (isApprovalGroup) {
                query.setParameter("bu", businessUnit);
            }

            query.setParameterList("typeList", ncTypes);

            List<Object[]> queryResult = query.list();

            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String,Map<String,Integer>> getNcTaskCounts(Session session, List<String> assignTo) {
        return getNcTaskCounts(session, assignTo, null, false);
    }

    public Map<String,Map<String,Integer>> getNcTaskCounts(Session session, List<String> assignTo, String businessUnit, boolean isApprovalGroup) {
        
        StringBuilder sql = new StringBuilder(1024);
        
        sql.append("SELECT NONCONFORM.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM NONCONFORM \n");
        sql.append("INNER JOIN NC_TASK_PLAN ON NONCONFORM.NCSN = NC_TASK_PLAN.NCSN AND NONCONFORM.BUSINESS_UNIT = NC_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE NC_TASK_PLAN.ASSIGN_TO IN ( :logs ) \n");
        sql.append("AND (NC_TASK_PLAN.TASK_COMPLETE = 'F') \n");
        if(!isApprovalGroup){
            sql.append("AND (NONCONFORM.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = NC_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");
        } else {
            sql.append("AND (NONCONFORM.BUSINESS_UNIT = (:bu)) \n");
        }
        sql.append("AND (NONCONFORM.NC_STATUS <> 'VD') \n");
        sql.append("AND (NONCONFORM.NC_STATUS <> 'CLS') \n");
        sql.append("GROUP BY NONCONFORM.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO ");
        
        LOGGER.debug("getNcTaskCounts: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", assignTo);
        if(isApprovalGroup) {
            query.setParameter("bu", businessUnit);
        }
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getCaCounts(Session session, List<String> whoResp, List<String> caTypesToView) {
        return  getCaCounts(session, whoResp, null, caTypesToView, false);
    }

    public Map<String,Map<String,Integer>> getCaCounts(Session session, List<String> approvers, String businessUnit, List<String> caTypes, boolean isApprovalGroup) {

        Map<String, Map<String, Integer>> result = new HashMap<>();
        if (caTypes != null && !caTypes.isEmpty()) {

            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM CORRECT N \n");
            sql.append("INNER JOIN CA_APPR APPR ON APPR.CASN = N.CASN AND APPR.BUSINESS_UNIT = N.BUSINESS_UNIT \n");
            sql.append("WHERE APPR.PRESP IN ( :approvers ) \n");
            sql.append("AND N.CA_TYPE IN ( :typeList ) \n");

            sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");

            if (!isApprovalGroup) {
                sql.append("AND (N.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID IN ( :approvers ) AND ALLOW_BU_ACCESS = 'T') ) \n");
            } else {
                sql.append("AND N.BUSINESS_UNIT = (:bu) \n");
            }

            sql.append("AND N.CA_STATUS = 'WA' \n");
            sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CA_APPR APPR2 WHERE APPR2.CASN = APPR.CASN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
            sql.append("GROUP BY N.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getCaCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            if (caTypes != null) {
                query.setParameterList("typeList", caTypes);
            }
            if (isApprovalGroup) {
                query.setParameter("bu", businessUnit);
            }
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String,Map<String,Integer>> getCaTaskCounts(Session session, List<String> assignTo) {
        return getCaTaskCounts(session, assignTo, null, false);
    }

    public Map<String,Map<String,Integer>> getCaTaskCounts(Session session, List<String> assignTo, String businessUnit, boolean isApprovalGroup) {
        
        StringBuilder sql = new StringBuilder(1024);
        
        sql.append("SELECT CORRECT.BUSINESS_UNIT, CA_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM CORRECT \n");
        sql.append("INNER JOIN CA_TASK_PLAN ON CORRECT.CASN = CA_TASK_PLAN.CASN AND CORRECT.BUSINESS_UNIT = CA_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE CA_TASK_PLAN.ASSIGN_TO IN ( :logs ) \n");
        sql.append("AND (CA_TASK_PLAN.VERIFIED_BY IS NULL OR CA_TASK_PLAN.VERIFIED_BY = '') \n");
        if(!isApprovalGroup) {
            sql.append("AND (CORRECT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = CA_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");
        } else {
            sql.append("AND CORRECT.BUSINESS_UNIT = ( :bu ) \n"); //CORRECT / CA Task Plan
        }
        sql.append("AND (CORRECT.CA_STATUS <> 'VD') \n");
        sql.append("AND (CORRECT.CA_STATUS <> 'CLS') \n");
        sql.append("GROUP BY CORRECT.BUSINESS_UNIT, CA_TASK_PLAN.ASSIGN_TO ");
        
        LOGGER.debug("getCaTaskCounts: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", assignTo);
        if(isApprovalGroup) {
            query.setParameter("bu", businessUnit);
        }
        
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getChCounts(Session session, List<String> whoResp, List<String> chTypes) {
        return getChCounts(session, whoResp, null, chTypes, false);
    }

    public Map<String,Map<String,Integer>> getChCounts(Session session, List<String> approvers, String businessUnit, List<String> chTypes, boolean isApprovalGroup) {

        Map<String,Map<String,Integer>> result = new HashMap<>();
        if (chTypes != null && !chTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM CH_IDENTIFICATION N \n");
            sql.append("INNER JOIN CH_APPR APPR ON APPR.CHSN = N.CHSN AND APPR.BUSINESS_UNIT = N.BUSINESS_UNIT \n");
            sql.append("WHERE \n");
            sql.append(" N.CH_TYPE IN ( :typeList ) \n");

            if (approvers != null && !approvers.isEmpty()) {
                sql.append(" AND APPR.PRESP IN ( :approvers ) \n");
            }
            sql.append("AND (APPR.APPROVEDBY IS NULL OR APPR.APPROVEDBY = '') \n");

            if (!isApprovalGroup) {
                sql.append("AND (N.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID IN ( :approvers ) AND ALLOW_BU_ACCESS = 'T') ) \n");
            } else {
                sql.append("AND N.BUSINESS_UNIT = (:bu) \n");
            }

            sql.append("AND N.CH_STATUS = 'WA' \n");
            sql.append("AND APPR.REVISION = (SELECT MAX(REVISION) FROM CH_APPR APPR2 WHERE APPR2.CHSN = APPR.CHSN AND APPR2.BUSINESS_UNIT = APPR.BUSINESS_UNIT) \n");
            sql.append("GROUP BY N.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getChCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());

            if (approvers != null && !approvers.isEmpty()) {
                query.setParameterList("approvers", approvers);
            }
            if (isApprovalGroup) {
                query.setParameter("bu", businessUnit);
            }
            if (chTypes != null && !chTypes.isEmpty()) {
                query.setParameterList("typeList", chTypes);
            }
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String,Map<String,Integer>> getAmCounts(Session session, List<String> assignTO, List<String> amTypes) {
        return getAmCounts(session, assignTO, null, amTypes, false);
    }

    public Map<String,Map<String,Integer>> getAmCounts(Session session, List<String> assignTO, String businessUnit, List<String> amTypes, boolean isApprovalGroup) {

        Map<String,Map<String,Integer>> result = new HashMap<>();
        if (amTypes != null && !amTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT BUSINESS_UNIT, ASSIGNED_TO, COUNT(1) AS TOTCNT \n");
            sql.append("FROM AM_RECORD \n");
            sql.append("WHERE ASSIGNED_TO IN ( :logs ) \n");
            if (!isApprovalGroup) {
                sql.append("AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = ASSIGNED_TO AND ALLOW_BU_ACCESS = 'T') ) \n");
            } else {
                sql.append("AND (BUSINESS_UNIT = (:bu)) \n");
            }
            sql.append("AND (R_STATUS = 'A') \n");
            sql.append(" AND AUDIT_TYPE IN ( :typeList ) \n");
            sql.append("AND (AUDIT_STATUS <> 'C') \n");
            sql.append("GROUP BY BUSINESS_UNIT, ASSIGNED_TO ");

            LOGGER.debug("getAmCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("logs", assignTO);
            if (isApprovalGroup) {
                query.setParameter("bu", businessUnit);
            }
            query.setParameterList("typeList", amTypes);
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String,Map<String,Integer>> getDmCounts(Session session, List<String> whoResp, List<String> dmTypes) {
        return getDmCounts(session, whoResp, null, dmTypes, false);
    }

    public Map<String,Map<String,Integer>> getDmCounts(Session session, List<String> approvers, String businessUnit, List<String> dmTypes, boolean isApprovalGroup) {

        Map<String,Map<String,Integer>> result = new HashMap<>();
        if (dmTypes != null && !dmTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append("SELECT N.BUSINESS_UNIT, APPR.PRESP, COUNT(1) AS TOTCNT \n");
            sql.append("FROM DM_DOCUMENT N \n");
            sql.append("INNER JOIN DM_APPR APPR ON APPR.DMSN = N.DMSN AND APPR.BUSINESS_UNIT = N.BUSINESS_UNIT AND APPR.DOC_REV = N.DOC_REV \n");
            sql.append("WHERE APPR.PRESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append("COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append("IN ( :approvers ) \n");
            sql.append("AND N.DM_TYPE_CODE IN ( :typeList ) \n");
            sql.append("AND (APPR.APPROVED_BY IS NULL OR APPR.APPROVED_BY = '') \n");

            if (!isApprovalGroup) {
                sql.append("AND (N.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID IN ( :approvers ) AND ALLOW_BU_ACCESS = 'T') ) \n");
            } else {
                sql.append("AND N.BUSINESS_UNIT = (:bu) \n");
            }

            sql.append("AND N.DM_STATUS = 'WA' \n");
            sql.append("GROUP BY N.BUSINESS_UNIT, APPR.PRESP ");

            LOGGER.debug("getDmCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("approvers", approvers);
            if (isApprovalGroup) {
                query.setParameter("bu", businessUnit);
            }

            query.setParameterList("typeList", dmTypes);
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String,Map<String,Integer>> getRiCriteriaCounts(Session session, List<String> logins) {
        return getRiCriteriaCounts(session, logins, null, false);
    }

    public Map<String,Map<String,Integer>> getRiCriteriaCounts(Session session, List<String> logins, String businessUnit, boolean isApprovalGroup) {
        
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
        sql.append("AND AC_ID_SECGRP_REL.LOGINID IN ( :logs )  \n");
        if(!isApprovalGroup) {
            sql.append("AND RI_CRITERIA.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = AC_ID_SECGRP_REL.LOGINID AND ALLOW_BU_ACCESS = 'T') \n");
        } else {
            sql.append("AND RI_CRITERIA.BUSINESS_UNIT = (:bu) \n");
        }
        sql.append("GROUP BY RI_CRITERIA.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");
        
        LOGGER.debug("getRiCriteriaCounts: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", logins);
        if(isApprovalGroup) {
            query.setParameter("bu", businessUnit);
        }
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getRiCommCritCounts(Session session, List<String> logins) {
        return getRiCommCritCounts(session, logins, null, false);
    }

    public Map<String,Map<String,Integer>> getRiCommCritCounts(Session session, List<String> logins, String businessUnit, boolean isApprovalGroup) {
        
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
        sql.append("AND AC_ID_SECGRP_REL.LOGINID IN ( :logs )  \n");
        if(!isApprovalGroup) {
            sql.append("AND RI_COMM_CRIT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = AC_ID_SECGRP_REL.LOGINID AND ALLOW_BU_ACCESS = 'T') \n");
        } else {
            sql.append("AND RI_COMM_CRIT.BUSINESS_UNIT = (:bu) \n");
        }
        sql.append("GROUP BY RI_COMM_CRIT.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");
        
        LOGGER.debug("getRiCommCritCounts: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", logins);
        if(isApprovalGroup) {
            query.setParameter("bu", businessUnit);
        }
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getIpCriteriaCounts(Session session, List<String> logins) {
        return getIpCriteriaCounts(session, logins, null, false);
    }

    public Map<String,Map<String,Integer>> getIpCriteriaCounts(Session session, List<String> logins, String businessUnit, boolean isApprovalGroup) {
        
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
        sql.append("AND AC_ID_SECGRP_REL.LOGINID IN ( :logs )  \n");
        if(!isApprovalGroup) {
            sql.append("AND IP_CRITERIA.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = AC_ID_SECGRP_REL.LOGINID AND ALLOW_BU_ACCESS = 'T') \n");
        } else {
            sql.append("AND  IP_CRITERIA.BUSINESS_UNIT = (:bu) \n");
        }
        sql.append("GROUP BY IP_CRITERIA.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");
        
        LOGGER.debug("getIpCriteriaCounts: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", logins);
        if(isApprovalGroup) {
            query.setParameter("bu", businessUnit);
        }
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public Map<String,Map<String,Integer>> getIpCommCritCounts(Session session, List<String> logins) {
        return getIpCommCritCounts(session, logins, null, false);
    }

    public Map<String,Map<String,Integer>> getIpCommCritCounts(Session session, List<String> logins, String businessUnit, boolean isApprovalGroup) {
        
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
        sql.append("AND AC_ID_SECGRP_REL.LOGINID IN ( :logs )  \n");
        if(!isApprovalGroup) {
            sql.append("AND IP_COMM_CRIT.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = AC_ID_SECGRP_REL.LOGINID AND ALLOW_BU_ACCESS = 'T') \n");
        } else {
            sql.append("AND IP_COMM_CRIT.BUSINESS_UNIT = ( :bu )  \n");
        }
        sql.append("GROUP BY IP_COMM_CRIT.BUSINESS_UNIT, AC_ID_SECGRP_REL.LOGINID \n");
        
        LOGGER.debug("getIpCommCritCounts: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", logins);
        if(isApprovalGroup) {
            query.setParameter("bu", businessUnit);
        }
        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }

    public int executeQuery(String sql, Session session){
        NativeQuery query = session.createNativeQuery(sql);
        return (int) query.uniqueResult();
    }

    public Map<String,Map<String,Integer>> getApqCounts(Session session, List<String> whoResp, List<String> apqTypes) {
        return  getApqCounts(session, whoResp, null,apqTypes, false);
    }

    public Map<String,Map<String,Integer>> getApqCounts(Session session, List<String> whoResp, String businessUnit, List<String> apqTypes, boolean isApprovalGroup) {

        Map<String,Map<String,Integer>> result = new HashMap<>();
        if (apqTypes != null && !apqTypes.isEmpty()) {
            StringBuilder sql = new StringBuilder(1024);

            sql.append(" SELECT BUSINESS_UNIT, APQ_WHO_RESP, COUNT(1) AS TOTCNT \n");
            sql.append(" FROM APQ_RECORD \n");
            sql.append(" WHERE APQ_WHO_RESP IN ( :logs ) \n");
            if (!isApprovalGroup) {
                sql.append(" AND (BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = APQ_WHO_RESP AND ALLOW_BU_ACCESS = 'T') ) \n");
            } else {
                sql.append(" AND BUSINESS_UNIT = (:bu) \n");
            }
            sql.append(" AND APQ_TYPE IN ( :typeList ) \n");
            sql.append(" AND (APQ_STATUS <> 'VD') \n");
            sql.append(" AND (APQ_STATUS <> 'CLS') \n");
            sql.append(" GROUP BY BUSINESS_UNIT, APQ_WHO_RESP ");

            LOGGER.debug("getApqCounts: " + sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("logs", whoResp);
            if (isApprovalGroup) {
                query.setParameter("bu", businessUnit);
            }
            query.setParameterList("typeList", apqTypes);
            List<Object[]> queryResult = query.list();
            result = objListToMap(queryResult);
        }
        return result;
    }

    public Map<String,Map<String,Integer>> getApqTaskCounts(Session session, List<String> assignTo) {
        return getApqTaskCounts(session, assignTo, null, false);
    }

    public Map<String,Map<String,Integer>> getApqTaskCounts(Session session, List<String> assignTo, String businessUnit, boolean isApprovalGroup) {

        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT APQ_RECORD.BUSINESS_UNIT, APQ_TASK_PLAN.ASSIGN_TO, COUNT(1) AS TOTCNT \n");
        sql.append("FROM APQ_RECORD \n");
        sql.append("INNER JOIN (SELECT DISTINCT APQSN, BUSINESS_UNIT, ASSIGN_TO FROM APQ_TASK_PLAN WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '')) APQ_TASK_PLAN " +
                "ON APQ_RECORD.APQSN = APQ_TASK_PLAN.APQSN AND APQ_RECORD.BUSINESS_UNIT = APQ_TASK_PLAN.BUSINESS_UNIT \n");
        sql.append("WHERE APQ_TASK_PLAN.ASSIGN_TO IN ( :logs ) \n");
        if(!isApprovalGroup) {
            sql.append("AND (APQ_RECORD.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = APQ_TASK_PLAN.ASSIGN_TO AND ALLOW_BU_ACCESS = 'T') ) \n");
        } else {
            sql.append("AND APQ_RECORD.BUSINESS_UNIT = ( :bu ) \n");
        }
        sql.append("AND (APQ_RECORD.APQ_STATUS <> 'VD') \n");
        sql.append("AND (APQ_RECORD.APQ_STATUS <> 'CLS') \n");
        sql.append("GROUP BY APQ_RECORD.BUSINESS_UNIT, APQ_TASK_PLAN.ASSIGN_TO ");

        LOGGER.debug("getApqTaskCounts: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("logs", assignTo);
        if(isApprovalGroup) {
            query.setParameter("bu", businessUnit);
        }

        List<Object[]> queryResult = query.list();
        Map<String,Map<String,Integer>> result = objListToMap(queryResult);
        return result;
    }
}
