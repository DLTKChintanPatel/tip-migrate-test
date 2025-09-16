// LINT_TAG 1D2CA9C46F4DA9B5CF3BC4EF7C2ED4B4A1160DA273FF8F4DB30BAAD0DD169D79
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmAging;
import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.domain.CmEngChngReqRel;
import com.tiptech.tipqadatamodel.domain.CmEngChngReqRelDTO;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmRecordHist;
import com.tiptech.tipqadatamodel.domain.CmTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;
import com.tiptech.tipqadatamodel.dto.CmTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTrackingReportResultDTO;
import com.tiptech.tipqadatamodel.dto.FindFormChangeManagementRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormChangeManagementResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmVoidDTO;
import com.tiptech.tipqadatamodel.dto.CmVoidListRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Repository(value = "ChangeManagementDAO")
@Transactional
public class ChangeManagementDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(ChangeManagementDAO.class);

    public CmRecord getCmRecordByCmsn(long cmsn, String businessUnit) {
        return getCmRecordByCmsn(sessionFactory.getCurrentSession(), cmsn, businessUnit);
    }
    public CmRecord getCmRecordByCmsn(Session session, long cmsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmsn", cmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(session, CmRecord.class, conditions);
    }

    public CmRecord getCmRecordByCmRecordPk(long cmRecordPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmRecordPk", cmRecordPk));
        return querySingle(session, CmRecord.class, conditions);
    }

    public Boolean saveOrUpdateCmRecord(CmRecord cmRecord) {
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateCmRecord(session, cmRecord);
    }

    public Boolean saveOrUpdateCmRecord(Session session, CmRecord cmRecord) {
        ZNextId zNextIdCm;
        if(cmRecord.getCmsn() == 0){
            zNextIdCm = getNext("CM_RECORD", cmRecord.getBusinessUnit(), "CMSN");
            cmRecord.setCmsn(zNextIdCm.getNextId());
            String cmnumber = cmRecord.getCmType() + getPaddedCmsn(cmRecord.getCmsn());
            cmRecord.setCmnumber(cmnumber);
        }
        List<Object> objectsToBeSaved = new ArrayList<>();
        objectsToBeSaved.add(cmRecord);
        CmRecordHist cmRecordHist = new CmRecordHist();
        PropertyHelper.copyProperties(cmRecord, cmRecordHist);
        objectsToBeSaved.add(cmRecordHist);
        return session == null ? saveOrUpdateObjects(objectsToBeSaved): saveOrUpdateObjects(session, objectsToBeSaved);
    }

    private String getPaddedCmsn(long aCmSn) {
        String cmsn = String.valueOf(aCmSn);
        String paddedCmsn = "00000000".substring(cmsn.length()) + cmsn;
        return paddedCmsn;
    }

    public List<CmListResultDTO> getCmList(Map<String, Set<String>> supplierSiteCodeMap, String customer, String businessUnit,
                                           List<String> buList, List<String> cmTypes, QueryOptionsDTO qOptions,
                                           int limit, boolean showDetail, String loginid, boolean isSupplierRestricted, boolean siteCodeActivated) {
        return getCmList(null, supplierSiteCodeMap, customer, businessUnit, buList, cmTypes, qOptions, limit, 0,
                null, showDetail, loginid, isSupplierRestricted, siteCodeActivated);
    }

    public List<CmListResultDTO> getCmList(Session session, Map<String, Set<String>> supplierSiteCodeMap, String customer, String businessUnit,
                                             List<String> buList, List<String> cmTypes, QueryOptionsDTO qOptions, int limit,
                                             long cmsn, List<Long> cmsnList, boolean showDetail, String loginid, boolean isSupplierRestricted, boolean siteCodeActivated) {
        List<CmListResultDTO> response = new ArrayList<>();
        if (qOptions == null) {
            qOptions = new QueryOptionsDTO();
        }
        List<SelectDTO> selects = qOptions.getSelects();

        if (businessUnit != null) {
            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT DISTINCT CM_RECORD.CMSN, \n");
            sql.append("    CM_RECORD.CMNUMBER, \n");
            sql.append("    CM_RECORD.CM_STATUS, \n");
            sql.append("    CM_RECORD.CM_SUMMARY, \n");
            sql.append("    CM_RECORD.CM_DATE_CREAT, \n");
            sql.append("    CM_RECORD.CM_INSPECTOR, \n");
            sql.append("    AC_IDS2.FIRSTNAME AS AUTHOR_FIRSTNAME,\n");
            sql.append("    AC_IDS2.LASTNAME AS AUTHOR_LASTNAME, \n");
            sql.append("    CM_RECORD.CM_WHO_RESP, \n");
            sql.append("    AC_IDS1.FIRSTNAME AS ASSIGNED_TO_FIRSTNAME, \n");
            sql.append("    AC_IDS1.LASTNAME AS ASSIGNED_TO_LASTNAME, \n");
            sql.append("    CM_RECORD.CM_PN, \n");
            sql.append("    G_ITEM_MASTER.PART_DESC, \n");
            sql.append("    CM_RECORD.CM_PN_REV, \n");
            sql.append("    CM_RECORD.CM_MODEL_NUMBER, \n");
            sql.append("    CM_RECORD.CUSTOMER_NUMBER, \n");
            sql.append("    G_CUSTOMER.CUSTOMER_NAME, \n");
            sql.append("    CM_RECORD.SALES_ORDER_NUMBER, \n");
            sql.append("    CM_RECORD.SALES_ORDER_LINE_NUMBER, \n");
            sql.append("    CM_RECORD.CM_SUPPLIER, \n");
            sql.append("    G_VENDOR.V_NAME, \n");
            sql.append("    CM_RECORD.SITE_CODE, \n");
            sql.append("    CM_RECORD.CM_SUP_PN, \n");
            sql.append("    CM_RECORD.CM_PO, \n");
            sql.append("    CM_RECORD.CM_LN, \n");
            sql.append("    CM_RECORD.RELEASE_NUM, \n");
            sql.append("    CM_RECORD.CM_DRAW_NUM, \n");
            sql.append("    CM_RECORD.CM_DRAW_REV, \n");
            sql.append("    CM_RECORD.CM_CONTRACT, \n");
            sql.append("    CM_RECORD.CM_PROJECT, \n");
            sql.append("    CM_RECORD.CM_PRIORITY, \n");
            sql.append("    CM_RECORD.CM_PROGRAMCODE, \n");
            sql.append("    CM_RECORD.CM_PART_CRITICALITY, \n");
            sql.append("    CM_RECORD.PRODUCT_GROUP, \n");
            sql.append("    CM_RECORD.PRODUCT_SUBGROUP, \n");
            sql.append("    CM_RECORD.MFG_PART_NUMBER, \n");
            sql.append("    CM_RECORD.PLANNER, \n");
            sql.append("    CM_RECORD.CM_BUYER, \n");
            sql.append("    CM_RECORD.NEXT_ESC_DATE, \n");
            sql.append("    CM_RECORD.LAST_ESC_LOGINID, \n");
            sql.append("    CM_RECORD.CM_REV, \n");
            sql.append("    CM_RECORD.CM_TYPE, \n");
            sql.append("    CM_RECORD.TYPE_REV, \n");
            sql.append("    CM_RECORD.REVISION, \n");
            sql.append("    CM_RECORD.WHO_MODIFIED, \n");
            sql.append("    CM_RECORD.DATE_MODIFIED, \n");
            sql.append("    CM_RECORD.BUSINESS_UNIT, \n");
            sql.append("    CM_RECORD.DUE_DATE, \n");
            sql.append("    CM_RECORD.OWNER, \n");
            sql.append("    CM_RECORD.CM_EXTENSION, \n");
            sql.append("    CM_RECORD.ALTERNATE, \n");
            sql.append("    CM_RECORD.CM_COMMODITY, \n");
            sql.append("    CM_RECORD.CM_DOCUMENT_COMPLETED, \n");
            sql.append("    CM_RECORD.CM_MSL_LEVEL, \n");
            sql.append("    CM_RECORD.REF_DOC_MODULE_CODE, \n");
            sql.append("    CM_RECORD.REF_DOC_SEQUENCE, \n");
            sql.append("    CM_RECORD.CATEGORY, \n");
            sql.append("    CM_RECORD.CA_NUM, \n");
            sql.append("    CM_RECORD.CH_NUM, \n");
            sql.append("    CM_RECORD.DM_NUM, \n");
            sql.append("    CM_RECORD.NC_NUM, \n");
            sql.append("    CM_RECORD.CHANGE_CLASSIFICATION, \n");
            sql.append("    CM_RECORD.CHANGE_DISPOSITION, \n");
            sql.append("    CM_RECORD.CHANGE_PRIORITY, \n");
            sql.append("    G_PROJECT.PROJECT_DESC \n");

            if (showDetail) {
                sql.append(", \n");
                sql.append("    CM_TASK_PLAN.DATE_COMPLETED, \n");
                sql.append("    CM_TASK_PLAN.DATE_EXTENDED, \n");
                sql.append("    CM_TASK_PLAN.NEXT_ESC_DATE AS TASK_PLAN_NEXT_ESC_DATE, \n");
                sql.append("    CM_TASK_PLAN.LAST_ESC_LOGINID AS TASK_PLAN_LAST_ESC_LOGINID, \n");
                sql.append("    CM_TASK_PLAN.TASK_SEQUENCE \n");
            }

            // handle selection additions here
            // TODO: we are not handling custom data in query builder properly
            // Only selecting those records but no database changes for CM_CUSTOM_DATA in Q_JOIN
            for (SelectDTO s : selects) {
                sql.append(", \n");
                sql.append(s.getDbField());
                sql.append(" AS ");
                sql.append(s.getSelectAs());
            }
            sql.append(" \n");

            sql.append("FROM CM_RECORD \n");
            boolean taskPlanTableJoined = false;

            for (String join : qOptions.getJoins()) {
                sql.append(join);
                sql.append("\n");
                taskPlanTableJoined = taskPlanTableJoined || join.contains("JOIN CM_TASK_PLAN");
            }
            sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (CM_RECORD.CM_WHO_RESP = AC_IDS1.LOGINID) \n");
            sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (CM_RECORD.CM_INSPECTOR = AC_IDS2.LOGINID) \n");
            sql.append("LEFT JOIN G_VENDOR ON (CM_RECORD.CM_SUPPLIER = G_VENDOR.V_NUMBER) \n");
            sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (CM_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_CUSTOMER ON (CM_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
            sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT IN (CM_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = CM_RECORD.CM_PN AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");
            if (showDetail && !taskPlanTableJoined) {
                sql.append("LEFT JOIN CM_TASK_PLAN ON (CM_RECORD.CMSN = CM_TASK_PLAN.CMSN \n");
                sql.append("        AND CM_RECORD.BUSINESS_UNIT = CM_TASK_PLAN.BUSINESS_UNIT) \n");
            }
            sql.append("LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = CM_RECORD.CM_PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n");
            sql.append("WHERE 1=1 \n");
            boolean getRecordWithOnlyCmsnCondition = cmsn != 0;
            if (getRecordWithOnlyCmsnCondition) {
                sql.append(" AND (CM_RECORD.CMSN = :cmsn) \n");
            } else {
                if(cmsnList != null) {
                    sql.append(" AND (CM_RECORD.CMSN IN (:cmsnList)) \n");
                } else if(cmTypes != null) {
                    sql.append(" AND (CM_RECORD.CM_TYPE IN (:cmTypes)) \n");
                }
                if (!StringHelper.stringListHasSubstring(qOptions.getCriteria(), "CM_RECORD.CM_STATUS") &&
                        !StringHelper.stringListHasSubstring(qOptions.getCriteria(), "CM_RECORD.CMNUMBER =")) {
                    sql.append("AND (CM_RECORD.CM_STATUS <> 'VD') \n");
                }

                if (!isNull(customer) && !customer.isEmpty()) {
                    sql.append("AND (CM_RECORD.CUSTOMER_NUMBER = :customer) \n");
                }

                for (String crit : qOptions.getCriteria()) {
                    sql.append(crit);
                    if (!crit.isEmpty()) {
                        sql.append("\n");
                    }
                }
            }
            sql.append("AND (CM_RECORD.BUSINESS_UNIT = :businessUnit) \n");
            if(isSupplierRestricted) {
                sql.append(" AND (\n");
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("CM_RECORD", "CM_WHO_RESP",  siteCodeActivated, loginid, businessUnit));
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("CM_RECORD", "CM_TASK_PLAN", "CMSN",
                        "ASSIGN_TO", "TASK_COMPLETE", "T", siteCodeActivated, loginid, businessUnit));
                sql.append(" )\n");
                sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "CM_RECORD", "CM_SUPPLIER", "SITE_CODE", siteCodeActivated));
            }
            sql.append(" ORDER BY CM_RECORD.CMSN \n");
            logger.debug("getCMList: " + sql.toString());

            if (session == null) {
                session = sessionFactory.getCurrentSession();
            }

            NativeQuery query = session.createNativeQuery(sql.toString());
            if (limit > 0L) {
                query.setMaxResults(limit);
            }

            if (getRecordWithOnlyCmsnCondition) {
                query.setParameter("cmsn", cmsn);
            } else {

                if (!isNull(customer) && !customer.isEmpty()) {
                    query.setParameter("customer", customer);
                }

                if(cmsnList != null) {
                    query.setParameterList("cmsnList", cmsnList);
                } else if(cmTypes != null) {
                    if (cmTypes.isEmpty()) {
                        cmTypes.add("");
                    }
                    query.setParameterList("cmTypes", cmTypes);
                }

                Map<String, List> vars = qOptions.getLists();
                for (String key : vars.keySet()) {
                    query.setParameterList(key, vars.get(key));
                }

                Map<String, Date> dates = qOptions.getDates();
                for (String key : dates.keySet()) {
                    query.setParameter(key, dates.get(key));
                }
            }
            query.setParameter("businessUnit", businessUnit);
            query.setParameterList("buList", buList);

            List<Object[]> queryResponse = query.list();

            for (Object item[] : queryResponse) {
                response.add(new CmListResultDTO(item, selects, showDetail, dateUtils));
            }
        }
        return response;
    }

    public List<CmAging> getCmActionHistoryList(long cmsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmsn", cmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));
        return queryList(CmAging.class, conditions, orders);
    }

    public CmAging getCmActionHistoryLatest(long cmsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmsn", cmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));
        List<CmAging> cmAgingList = queryList(CmAging.class, conditions, orders, 1);

        return cmAgingList.isEmpty() || cmAgingList.get(0) == null ? null: cmAgingList.get(0);
    }

    public void deleteCm(String businessUnit, long cmsn) {
        Session session = sessionFactory.getCurrentSession();

        //Delete from CM_RECORD
        deleteRecordFromCmTableForCmsnAndBu(session, "CM_RECORD", cmsn, businessUnit);

        //Delete from CM_RECORD_HIST
        deleteRecordFromCmTableForCmsnAndBu(session, "CM_RECORD_HIST", cmsn, businessUnit);

        //Delete from CM_APPR
        deleteRecordFromCmTableForCmsnAndBu(session, "CM_APPR", cmsn, businessUnit);

        //Delete from CM_CUSTOM_DATA
        deleteRecordFromCmTableForCmsnAndBu(session, "CM_CUSTOM_DATA", cmsn, businessUnit);

        //Delete from CM_SUBSCRIPTION_RELATION
        deleteRecordFromCmTableForCmsnAndBu(session, "CM_SUBSCRIPTION_RELATION", cmsn, businessUnit);

        //Delete from CM_TASK_PLAN
        deleteRecordFromCmTableForCmsnAndBu(session, "CM_TASK_PLAN", cmsn, businessUnit);

        //Delete from CM_TASK_PLAN_HIST
        deleteRecordFromCmTableForCmsnAndBu(session, "CM_TASK_PLAN_HIST", cmsn, businessUnit);
    }

    private void deleteRecordFromCmTableForCmsnAndBu(Session session, String tableName, long cmsn, String businessUnit) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("DELETE FROM " + tableName +" \n");
        sql.append("WHERE CMSN = :cmsn \n");
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("cmsn", cmsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }

    public List<CmAppr> getApprovalsForCmRecord(Session session, long cmsn, String businessUnit, boolean onlyOpen) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "cmsn", cmsn));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(onlyOpen) {
            queryConditionList.add(new QueryCondition(ConditionType.NULL, "approvalStatus", null));
            queryConditionList.add(new QueryCondition(ConditionType.NULL, "datetimeAppr", null));
        }
        return queryList(CmAppr.class, queryConditionList, session);
    }

    public void saveObject(Session session, Object object) {
        session.save(object);
    }

    public void deleteObject(Session session, Object object) {
        session.delete(object);
    }

    public List<CmAppr> getCmApprovalsList(long cmsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmsn", cmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "revision"));
        return queryList(CmAppr.class, conditions, orderConditions);
    }

    public List<CmAppr> getCmApprovalsByPresp(long cmsn, String presp, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmsn", cmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "presp", presp));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(CmAppr.class, conditions);
    }

    public List<CmEngChngReqRelDTO> getCmEngChngReqRelList(long cmsn, String businessUnit) {
        List<CmEngChngReqRelDTO> cmEngChngReqRelList = new ArrayList<>();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT CHNG_REL.CMSN, \n");
        sql.append("    CHNG_REL.PART_NUMBER, \n");
        sql.append("    CHNG_REL.OLD_REV, \n");
        sql.append("    CHNG_REL.NEW_REV, \n");
        sql.append("    CHNG_REL.DM_NUM, \n");
        sql.append("    CHNG_REL.DOC_REV, \n");
        sql.append("    CHNG_REL.DM_CATEGORY_CODE, \n");
        sql.append("    CHNG_REL.CATEGORY, \n");
        sql.append("    CHNG_REL.CHANGE_CLASSIFICATION, \n");
        sql.append("    CHNG_REL.CHANGE_DISPOSITION, \n");
        sql.append("    CHNG_REL.CHANGE_EFFECTIVITY, \n");
        sql.append("    CHNG_REL.CA_NUM, \n");
        sql.append("    CHNG_REL.CH_NUM, \n");
        sql.append("    CHNG_REL.CM_NUM, \n");
        sql.append("    CHNG_REL.NC_NUM, \n");
        sql.append("    CHNG_REL.BUSINESS_UNIT, \n");
        sql.append("    CHNG_REL.WHO_MODIFIED, \n");
        sql.append("    CHNG_REL.DATE_MODIFIED, \n");
        sql.append("    CHNG_REL.REVISION, \n");
        sql.append("    CHNG_REL.CM_ENG_CHNG_REQ_REL_PK, \n");
        sql.append("    CORRECT.CA_STATUS, \n");
        sql.append("    CH_IDENTIFICATION.CH_STATUS, \n");
        sql.append("    CM_RECORD.CM_STATUS, \n");
        sql.append("    NONCONFORM.NC_STATUS, \n");
        sql.append("    G_ITEM_MASTER.PART_DESC, \n");
        sql.append("    CHNG_REL.DM_STATUS \n");

        sql.append("    FROM CM_ENG_CHNG_REQ_REL CHNG_REL \n");

        sql.append("    LEFT JOIN NONCONFORM ON (NONCONFORM.NCNUMBER = CHNG_REL.NC_NUM AND NONCONFORM.BUSINESS_UNIT = CHNG_REL.BUSINESS_UNIT) \n");
        sql.append("    LEFT JOIN CORRECT ON (CORRECT.CANUMBER = CHNG_REL.CA_NUM AND CORRECT.BUSINESS_UNIT = CHNG_REL.BUSINESS_UNIT) \n");
        sql.append("    LEFT JOIN CH_IDENTIFICATION ON (CH_IDENTIFICATION.CHNUMBER = CHNG_REL.CH_NUM AND CH_IDENTIFICATION.BUSINESS_UNIT = CHNG_REL.BUSINESS_UNIT) \n");
        sql.append("    LEFT JOIN CM_RECORD ON (CM_RECORD.CMNUMBER = CHNG_REL.CM_NUM AND CM_RECORD.BUSINESS_UNIT = CHNG_REL.BUSINESS_UNIT) \n");
        sql.append("    LEFT JOIN G_ITEM_MASTER ON (G_ITEM_MASTER.PART_NUMBER = CHNG_REL.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT = CHNG_REL.BUSINESS_UNIT) \n");

        sql.append("    WHERE CHNG_REL.CMSN = :cmsn \n");
        sql.append("    AND CHNG_REL.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("cmsn", cmsn);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResponse = query.list();

        for (Object item[] : queryResponse) {
            cmEngChngReqRelList.add(new CmEngChngReqRelDTO(item));
        }

        return cmEngChngReqRelList;
    }

    public List<CmVoidDTO> getCmVoidList(CmVoidListRequestDTO req,List<String> cmTypes, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT \n");
        sql.append(" 	cmr.CMSN, \n");
        sql.append(" 	cmr.CMNUMBER, \n");
        sql.append(" 	cmr.CM_TYPE, \n");
        sql.append(" 	cmr.TYPE_REV, \n");
        sql.append(" 	cmr.CM_STATUS, \n");
        sql.append(" 	cmr.CM_PN, \n");
        sql.append(" 	cmr.CM_PO, \n");
        sql.append(" 	cmr.CM_SUMMARY, \n");
        sql.append(" 	cmr.CM_WHO_RESP, \n");
        sql.append(" 	cmr.WHO_MODIFIED, \n");
        sql.append(" 	cmr.BUSINESS_UNIT, \n");
        sql.append("    cmr.DATE_MODIFIED \n");
        sql.append(" FROM \n");
        sql.append(" 	CM_RECORD cmr \n");
        sql.append("    WHERE cmr.BUSINESS_UNIT = :businessUnit ");
        sql.append("        AND cmr.CM_STATUS IN ( :statusList) ");

        if (!StringHelper.isNullorEmpty(req.getCmnumber())) {
            if (req.getCmnumber().contains("%") || req.getCmnumber().contains("_")) {
                sql.append("AND cmr.CMNUMBER LIKE :cmNumber \n");
            } else {
                sql.append("AND cmr.CMNUMBER = :cmNumber \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCmPo())) {
            if (req.getCmPo().contains("%") || req.getCmPo().contains("_")) {
                sql.append("AND cmr.CM_PO LIKE :cmPo \n");
            } else {
                sql.append("AND cmr.CM_PO = :cmPo \n");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCmPn())) {
            if (req.getCmPn().contains("%") || req.getCmPn().contains("_")) {
                sql.append("AND cmr.CM_PN LIKE :cmPn \n");
            } else {
                sql.append("AND cmr.CM_PN = :cmPn \n");
            }
        }

        if (!isNull(cmTypes) && !cmTypes.isEmpty()) {
            sql.append("AND cmr.CM_TYPE IN (:cmTypes) \n");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "cmr", "CM_SUPPLIER", "SITE_CODE", activeBySiteCode));

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameterList("statusList", req.getCmStatus());

        if (!StringHelper.isNullorEmpty(req.getCmnumber())) {
            query.setParameter("cmNumber", req.getCmnumber());
        }
        if (!StringHelper.isNullorEmpty(req.getCmPo())) {
            query.setParameter("cmPo", req.getCmPo());
        }
        if (!StringHelper.isNullorEmpty(req.getCmPn())) {
            query.setParameter("cmPn", req.getCmPn());
        }
        if (!isNull(cmTypes) && !cmTypes.isEmpty()) {
            query.setParameter("cmTypes", cmTypes);
        }

        List<Object[]> cmDataList = query.list();
        List<CmVoidDTO> cmVoidDTOList = cmDataList.stream().map(x -> new CmVoidDTO(x)).collect(Collectors.toList());

        return cmVoidDTOList;
    }

    public List<CmRecord> getCmRecordListForEscalation(String businessUnit) {
        List<String> cmStatusList = new ArrayList<>();
        cmStatusList.add("NEW");
        cmStatusList.add("WA");
        cmStatusList.add("WCL");
        cmStatusList.add("WP");
        List<BaseDAO.QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "cmStatus", cmStatusList));
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.NOT_NULL, "nextEscDate", null));
        return queryList(CmRecord.class, queryConditionList);
    }

    public List<FindFormChangeManagementResponseDTO> getChangeManagementList(FindFormChangeManagementRequestDTO req) {
        List<FindFormChangeManagementResponseDTO> response = new ArrayList<>();

        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CM_RECORD.CMNUMBER, \n");
        sql.append(" CM_RECORD.CM_SUMMARY, \n");
        sql.append(" CM_TYPE_HIST.TYPE, \n");
        sql.append(" CM_TYPE_HIST.CM_STYLE, \n");
        sql.append(" CM_RECORD.CM_PN, \n");
        sql.append(" CM_RECORD.CM_SUPPLIER, \n");
        sql.append(" CM_RECORD.BUSINESS_UNIT, \n");
        sql.append(" CM_RECORD.CM_STATUS, \n");
        sql.append(" CM_RECORD.CMSN \n");
        sql.append("FROM CM_RECORD \n");
        sql.append("    LEFT JOIN CM_TYPE_HIST ON (CM_RECORD.TYPE_REV = CM_TYPE_HIST.TYPE_REV) \n");
        sql.append("    AND (CM_RECORD.CM_TYPE = CM_TYPE_HIST.TYPE) \n");
        sql.append("    AND (CM_RECORD.BUSINESS_UNIT = CM_TYPE_HIST.BUSINESS_UNIT) \n");

        sql.append("WHERE CM_RECORD.BUSINESS_UNIT = :businessUnit ");
        if (!StringHelper.isNullorEmpty(req.getCmnumber())) {
            if (req.getCmnumber().contains("%")) {
                sql.append("AND CM_RECORD.CMNUMBER LIKE :cmnumber ");
            } else {
                sql.append("AND CM_RECORD.CMNUMBER = :cmnumber ");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCmSummary())) {
            if (req.getCmSummary().contains("%")) {
                sql.append("AND CM_RECORD.CM_SUMMARY LIKE :cmSummary ");
            } else {
                sql.append("AND CM_RECORD.CM_SUMMARY = :cmSummary ");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCmType())) {
            sql.append("AND CM_TYPE_HIST.TYPE = :cmType ");
        }
        if (!StringHelper.isNullorEmpty(req.getCmStyle())) {
            if (req.getCmStyle().contains("%")) {
                sql.append("AND CM_TYPE_HIST.CM_STYLE LIKE :cmStyle ");
            } else {
                sql.append("AND CM_TYPE_HIST.CM_STYLE = :cmStyle ");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%")) {
                sql.append("AND CM_RECORD.CM_PN LIKE :partNumber ");
            } else {
                sql.append("AND CM_RECORD.CM_PN = :partNumber ");
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCmSupplier())) {
            if (req.getCmSupplier().contains("%")) {
                sql.append("AND CM_RECORD.CM_SUPPLIER LIKE :cmSupplier ");
            } else {
                sql.append("AND CM_RECORD.CM_SUPPLIER = :cmSupplier ");
            }
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", req.getBusinessUnit());
        if (!StringHelper.isNullorEmpty(req.getCmnumber())) {
            query.setParameter("cmnumber", req.getCmnumber());
        }
        if (!StringHelper.isNullorEmpty(req.getCmSummary())) {
            query.setParameter("cmSummary", req.getCmSummary());
        }
        if (!StringHelper.isNullorEmpty(req.getCmType())) {
            query.setParameter("cmType", req.getCmType());
        }
        if (!StringHelper.isNullorEmpty(req.getCmStyle())) {
            query.setParameter("cmStyle", req.getCmStyle());
        }
        if (!StringHelper.isNullorEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }
        if (!StringHelper.isNullorEmpty(req.getCmSupplier())) {
            query.setParameter("cmSupplier", req.getCmSupplier());
        }

        List<Object[]> queryResponse = query.list();

        for (Object item[] : queryResponse) {
            FindFormChangeManagementResponseDTO changeManagement = new FindFormChangeManagementResponseDTO();
            changeManagement.setCmnumber((String) item[0]);
            changeManagement.setCmSummary((String) item[1]);
            changeManagement.setCmType((String) item[2]);
            changeManagement.setCmStyle((String) item[3]);
            changeManagement.setPartNumber((String) item[4]);
            changeManagement.setCmSupplier((String) item[5]);
            changeManagement.setBusinessUnit((String) item[6]);
            changeManagement.setCmStatus((String) item[7]);
            changeManagement.setCmsn((BigDecimal) item[8]);
            response.add(changeManagement);
        }
        return response;
    }

    public List<CmTypeRptTypeRel> getCmTypeToRptTypeRelList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CmTypeRptTypeRel.class, conditions);
    }

   public List<CmTrackingReportResultDTO> getCmRecordsForTrackingReport(List<String> buList, CmTrackingReportRequestDTO req, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(1024);

        baseQueryForTrackingReport(sql);
        addQueryConditionsForTrackingReport(sql, req, activeBySiteCode);
        addGroupByConditionForTrackingReport(sql, req.getGroupBy());

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        populateSqlConditionalValuesForTrackingReport(query, req, buList);

        List<Object[]> queryResponse = query.list();

        List<CmTrackingReportResultDTO> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            CmTrackingReportResultDTO dto = new CmTrackingReportResultDTO(item);
            response.add(dto);
        }

        return response;
    }


    void baseQueryForTrackingReport(StringBuilder sql) {
        sql.append("SELECT CM_RECORD.CMNUMBER, \n");
        sql.append("CM_RECORD.CM_STATUS, \n");
        sql.append("CM_RECORD.OWNER, \n");
        sql.append("CM_RECORD.CM_PN, \n");
        sql.append("CM_RECORD.DUE_DATE, \n");
        sql.append("CM_RECORD.CHANGE_CLASSIFICATION, \n");
        sql.append("CM_RECORD.CHANGE_PRIORITY, \n");
        sql.append("CM_RECORD.CM_SUMMARY \n");

        sql.append("FROM CM_RECORD \n");
        sql.append("WHERE CM_RECORD.BUSINESS_UNIT IN (:buList) \n");
    }

    private void addQueryConditionsForTrackingReport(StringBuilder sql, CmTrackingReportRequestDTO req, boolean activeBySiteCode) {

        if (req.getCmTypeList() != null && !req.getCmTypeList().isEmpty()) {
            sql.append("AND CM_RECORD.CM_TYPE IN (:cmTypeList) \n");
        }

        if (req.getDateCreatedFrom() != null) {
            sql.append("AND CM_RECORD.CM_DATE_CREAT >= :dateCreatedFrom \n");
        }

        if (req.getDateCreatedTo() != null) {
            sql.append("AND CM_RECORD.CM_DATE_CREAT <= :dateCreatedTo \n");
        }

        if (req.getDateDueFrom() != null) {
            sql.append("AND CM_RECORD.DUE_DATE >= :dateDueFrom \n");
        }

        if (req.getDateDueTo() != null) {
            sql.append("AND CM_RECORD.DUE_DATE <= :dateDueTo \n");
        }

        if (req.getCmStatusList() != null && !req.getCmStatusList().isEmpty()) {
            sql.append("AND CM_RECORD.CM_STATUS IN (:cmStatusList) \n");
        }

        if (StringUtils.isNotEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                sql.append("AND CM_RECORD.CM_PN LIKE :partNumber \n");
            } else {
                sql.append("AND CM_RECORD.CM_PN = :partNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPlanner())) {
            if (req.getPlanner().contains("%") || req.getPlanner().contains("_")) {
                sql.append("AND CM_RECORD.PLANNER LIKE :planner \n");
            } else {
                sql.append("AND CM_RECORD.PLANNER = :planner \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getModelNumber())) {
            if (req.getModelNumber().contains("%") || req.getModelNumber().contains("_")) {
                sql.append("AND CM_RECORD.CM_MODEL_NUMBER LIKE :modelNumber \n");
            } else {
                sql.append("AND CM_RECORD.CM_MODEL_NUMBER = :modelNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getOwner())) {
            if (req.getOwner().contains("%") || req.getOwner().contains("_")) {
                sql.append("AND CM_RECORD.OWNER LIKE :owner \n");
            } else {
                sql.append("AND CM_RECORD.OWNER = :owner \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getCustomer())) {
            if (req.getCustomer().contains("%") || req.getCustomer().contains("_")) {
                sql.append("AND CM_RECORD.CUSTOMER_NUMBER LIKE :customer \n");
            } else {
                sql.append("AND CM_RECORD.CUSTOMER_NUMBER = :customer \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSupplierNumber())) {
            if (req.getSupplierNumber().contains("%") || req.getSupplierNumber().contains("_")) {
                sql.append("AND CM_RECORD.CM_SUPPLIER LIKE :supplierNumber \n");
            } else {
                sql.append("AND CM_RECORD.CM_SUPPLIER = :supplierNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSiteCode())) {
            if (req.getSiteCode().contains("%") || req.getSiteCode().contains("_")) {
                sql.append("AND CM_RECORD.SITE_CODE LIKE :siteCode \n");
            } else {
                sql.append("AND CM_RECORD.SITE_CODE = :siteCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPoNumber())) {
            if (req.getPoNumber().contains("%") || req.getPoNumber().contains("_")) {
                sql.append("AND CM_RECORD.CM_PO LIKE :poNumber \n");
            } else {
                sql.append("AND CM_RECORD.CM_PO = :poNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPartCriticalityCode())) {
            if (req.getPartCriticalityCode().contains("%") || req.getPartCriticalityCode().contains("_")) {
                sql.append("AND CM_RECORD.CM_PART_CRITICALITY LIKE :partCriticalityCode \n");
            } else {
                sql.append("AND CM_RECORD.CM_PART_CRITICALITY = :partCriticalityCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                sql.append("AND CM_RECORD.CM_COMMODITY LIKE :commRefNum \n");
            } else {
                sql.append("AND CM_RECORD.CM_COMMODITY = :commRefNum \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProductGroup())) {
            if (req.getProductGroup().contains("%") || req.getProductGroup().contains("_")) {
                sql.append("AND CM_RECORD.PRODUCT_GROUP LIKE :productGroup \n");
            } else {
                sql.append("AND CM_RECORD.PRODUCT_GROUP = :productGroup \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProgramCode())) {
            if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                sql.append("AND CM_RECORD.CM_PROGRAMCODE LIKE :programCode \n");
            } else {
                sql.append("AND CM_RECORD.CM_PROGRAMCODE = :programCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProject())) {
            if (req.getProject().contains("%") || req.getProject().contains("_")) {
                sql.append("AND CM_RECORD.CM_PROJECT LIKE :project \n");
            } else {
                sql.append("AND CM_RECORD.CM_PROJECT = :project \n");
            }
        }

        if (!isNull(req.getPoLine())) {
            sql.append("AND CM_RECORD.CM_LN = :poLine \n");
        }

        if (StringUtils.isNotEmpty(req.getPartBuyer())) {
            if (req.getPartBuyer().contains("%") || req.getPartBuyer().contains("_")) {
                sql.append("AND CM_RECORD.CM_BUYER LIKE :cmBuyer \n");
            } else {
                sql.append("AND CM_RECORD.CM_BUYER = :cmBuyer \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getCmDrawNum())) {
            if (req.getCmDrawNum().contains("%") || req.getCmDrawNum().contains("_")) {
                sql.append("AND CM_RECORD.CM_DRAW_NUM LIKE :cmDrawNum \n");
            } else {
                sql.append("AND CM_RECORD.CM_DRAW_NUM = :cmDrawNum \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getChangeClassification())) {
            sql.append("AND CM_RECORD.CHANGE_CLASSIFICATION = :changeClassification \n");
        }

        if (StringUtils.isNotEmpty(req.getChangeDisposition())) {
            sql.append("AND CM_RECORD.CHANGE_DISPOSITION = :changeDisposition \n");
        }

        if (StringUtils.isNotEmpty(req.getChangePriority())) {
            sql.append("AND CM_RECORD.CHANGE_PRIORITY = :changePriority \n");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "CM_RECORD", "CM_SUPPLIER", "SITE_CODE", activeBySiteCode));

    }

    private void addGroupByConditionForTrackingReport(StringBuilder sql, String groupBy) {
        switch (groupBy) {
            case "customer":
                sql.append("ORDER BY CM_RECORD.CUSTOMER_NUMBER, ");
                break;
            case "drawingNumber":
                sql.append("ORDER BY CM_RECORD.CM_DRAW_NUM, ");
                break;
            case "owner":
                sql.append("ORDER BY CM_RECORD.OWNER, ");
                break;
            case "partNumber":
                sql.append("ORDER BY CM_RECORD.CM_PN, ");
                break;
            case "changePriority":
                sql.append("ORDER BY CM_RECORD.CHANGE_PRIORITY, ");
                break;
            case "changeClassification":
                sql.append("ORDER BY CM_RECORD.CHANGE_CLASSIFICATION, ");
                break;
            case "changeDisposition":
                sql.append("ORDER BY CM_RECORD.CHANGE_DISPOSITION, ");
                break;
            default:
                sql.append("ORDER BY CM_RECORD.CM_TYPE, ");
                break;
        }
        sql.append("CM_RECORD.CMNUMBER \n");

    }

    private void populateSqlConditionalValuesForTrackingReport(NativeQuery query, CmTrackingReportRequestDTO req, List<String> buList) {
        query.setParameterList("buList", buList);

        if (req.getCmTypeList() != null && !req.getCmTypeList().isEmpty()) {
            query.setParameterList("cmTypeList", req.getCmTypeList());
        }

        if (req.getDateCreatedFrom() != null) {
            query.setParameter("dateCreatedFrom", req.getDateCreatedFrom());
        }

        if (req.getDateCreatedTo() != null) {
            query.setParameter("dateCreatedTo", req.getDateCreatedTo());
        }

        if (req.getDateDueFrom() != null) {
            query.setParameter("dateDueFrom", req.getDateDueFrom());
        }

        if (req.getDateDueTo() != null) {
            query.setParameter("dateDueTo", req.getDateDueTo());
        }

        if (req.getCmStatusList() != null && !req.getCmStatusList().isEmpty()) {
            query.setParameterList("cmStatusList", req.getCmStatusList());
        }

        if (StringUtils.isNotEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }

        if (StringUtils.isNotEmpty(req.getPlanner())) {
            query.setParameter("planner", req.getPlanner());
        }

        if (StringUtils.isNotEmpty(req.getModelNumber())) {
            query.setParameter("modelNumber", req.getModelNumber());
        }

        if (StringUtils.isNotEmpty(req.getOwner())) {
            query.setParameter("owner", req.getOwner());
        }

        if (StringUtils.isNotEmpty(req.getCustomer())) {
            query.setParameter("customer", req.getCustomer());
        }

        if (StringUtils.isNotEmpty(req.getSupplierNumber())) {
            query.setParameter("supplierNumber", req.getSupplierNumber());
        }

        if (StringUtils.isNotEmpty(req.getSiteCode())) {
            query.setParameter("siteCode", req.getSiteCode());
        }

        if (StringUtils.isNotEmpty(req.getPoNumber())) {
            query.setParameter("poNumber", req.getPoNumber());
        }

        if (StringUtils.isNotEmpty(req.getPartCriticalityCode())) {
            query.setParameter("partCriticalityCode", req.getPartCriticalityCode());
        }

        if (StringUtils.isNotEmpty(req.getCommRefNum())) {
            query.setParameter("commRefNum", req.getCommRefNum());
        }

        if (StringUtils.isNotEmpty(req.getProductGroup())) {
            query.setParameter("productGroup", req.getProductGroup());
        }

        if (StringUtils.isNotEmpty(req.getProgramCode())) {
            query.setParameter("programCode", req.getProgramCode());
        }

        if (StringUtils.isNotEmpty(req.getProject())) {
            query.setParameter("project", req.getProject());
        }

        if (!isNull(req.getPoLine())) {
            query.setParameter("poLine", req.getPoLine());
        }

        if (StringUtils.isNotEmpty(req.getPartBuyer())) {
            query.setParameter("cmBuyer", req.getPartBuyer());
        }

        if (StringUtils.isNotEmpty(req.getCmDrawNum())) {
            query.setParameter("cmDrawNum", req.getCmDrawNum());
        }

        if (StringUtils.isNotEmpty(req.getChangeClassification())) {
            query.setParameter("changeClassification", req.getChangeClassification());
        }

        if (StringUtils.isNotEmpty(req.getChangeDisposition())) {
            query.setParameter("changeDisposition", req.getChangeDisposition());
        }

        if (StringUtils.isNotEmpty(req.getChangePriority())) {
            query.setParameter("changePriority", req.getChangePriority());
        }

    }

    public CmEngChngReqRel getCmEngChngReqRelByPk(long cmEngChngReqRelPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "cmEngChngReqRelPk", cmEngChngReqRelPk));
        CmEngChngReqRel response = querySingle(session, CmEngChngReqRel.class, conditions);
        if (response != null) {
            session.detach(response);
        }
        return  response;
    }
}
