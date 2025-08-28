// LINT_TAG 84BE3E439D7B77C929ABE5F57B632ACFFF512B6FA17521E8C38429C7F08417DB
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.RskAging;
import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskRecordHist;
import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.PotentialAreasOfImpactRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskListResultDTO;
import com.tiptech.tipqadatamodel.dto.RskTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTrackingReportResultDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "RiskManagementDAO")
@Transactional
public class RiskManagementDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(RiskManagementDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public List<RskListResultDTO> getRskList(Session session, String customer, String businessUnit,
                                             List<String> buList, List<String> rskTypes, QueryOptionsDTO qOptions, int limit,
                                             long rsksn, List<Long> rsksnList) {
        return getRskList(session, customer, businessUnit, buList, rskTypes, qOptions, limit, rsksn,
                rsksnList, false, null, "", false, false);
    }
    public List<RskListResultDTO> getRskList(Session session, String customer, String businessUnit,
                                             List<String> buList, List<String> rskTypes, QueryOptionsDTO qOptions, int limit,
                                             long rsksn, List<Long> rsksnList, boolean showTaskPlanningDetail, Map<String,
                                             Set<String>> supplierSiteCodeMap, String loginid, boolean isSupplierRestricted, boolean siteCodeActivated) {

        List<RskListResultDTO> response = new ArrayList<>();
        if(qOptions == null) {
            qOptions = new QueryOptionsDTO();
        }
        List<SelectDTO> selects = qOptions.getSelects();

        if (businessUnit != null) {
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT DISTINCT RSK_RECORD.RSKSN, \n");
            sql.append("    RSK_RECORD.RSKNUMBER, \n");
            sql.append("    RSK_RECORD.RSK_STATUS, \n");
            sql.append("    RSK_RECORD.RSK_SUMMARY, \n");
            sql.append("    RSK_RECORD.RSK_DATE_CREAT, \n");
            sql.append("    RSK_RECORD.RSK_INSPECTOR, \n");
            sql.append("    AC_IDS2.FIRSTNAME AS AUTHOR_FIRSTNAME,\n");
            sql.append("    AC_IDS2.LASTNAME AS AUTHOR_LASTNAME, \n");
            sql.append("    RSK_RECORD.RSK_WHO_RESP, \n");
            sql.append("    AC_IDS1.FIRSTNAME AS ASSIGNED_TO_FIRSTNAME, \n");
            sql.append("    AC_IDS1.LASTNAME AS ASSIGNED_TO_LASTNAME, \n");
            sql.append("    RSK_RECORD.RSK_PN, \n");
            sql.append("    G_ITEM_MASTER.PART_DESC, \n");
            sql.append("    RSK_RECORD.RSK_PN_REV, \n");
            sql.append("    RSK_RECORD.RSK_MODEL_NUMBER, \n");
            sql.append("    RSK_RECORD.CUSTOMER_NUMBER, \n");
            sql.append("    G_CUSTOMER.CUSTOMER_NAME, \n");
            sql.append("    RSK_RECORD.SALES_ORDER_NUMBER, \n");
            sql.append("    RSK_RECORD.SALES_ORDER_LINE_NUMBER, \n");
            sql.append("    RSK_RECORD.RSK_SUPPLIER, \n");
            sql.append("    G_VENDOR.V_NAME, \n");
            sql.append("    RSK_RECORD.SITE_CODE, \n");
            sql.append("    RSK_RECORD.RSK_SUP_PN, \n");
            sql.append("    RSK_RECORD.RSK_PO, \n");
            sql.append("    RSK_RECORD.RSK_LN, \n");
            sql.append("    RSK_RECORD.RELEASE_NUM, \n");
            sql.append("    RSK_RECORD.RSK_DRAW_NUM, \n");
            sql.append("    RSK_RECORD.RSK_DRAW_REV, \n");
            sql.append("    RSK_RECORD.RSK_CONTRACT, \n");
            sql.append("    RSK_RECORD.RSK_PROJECT, \n");
            sql.append("    RSK_RECORD.RSK_PRIORITY, \n");
            sql.append("    RSK_RECORD.RSK_PROGRAMCODE, \n");
            sql.append("    RSK_RECORD.RSK_PART_CRITICALITY, \n");
            sql.append("    RSK_RECORD.PRODUCT_GROUP, \n");
            sql.append("    RSK_RECORD.PRODUCT_SUBGROUP, \n");
            sql.append("    RSK_RECORD.MFG_PART_NUMBER, \n");
            sql.append("    RSK_RECORD.PLANNER, \n");
            sql.append("    RSK_RECORD.RSK_BUYER, \n");
            sql.append("    RSK_RECORD.NEXT_ESC_DATE, \n");
            sql.append("    RSK_RECORD.LAST_ESC_LOGINID, \n");
            sql.append("    RSK_RECORD.RSK_REV, \n");
            sql.append("    RSK_RECORD.RSK_TYPE, \n");
            sql.append("    RSK_RECORD.TYPE_REV, \n");
            sql.append("    RSK_RECORD.REVISION, \n");
            sql.append("    RSK_RECORD.WHO_MODIFIED, \n");
            sql.append("    RSK_RECORD.DATE_MODIFIED, \n");
            sql.append("    RSK_RECORD.BUSINESS_UNIT, \n");
            sql.append("    RSK_RECORD.DUE_DATE, \n");
            sql.append("    RSK_RECORD.OWNER, \n");
            sql.append("    RSK_RECORD.RSK_EXTENSION, \n");
            sql.append("    RSK_RECORD.RSK_MSL_LEVEL, \n");
            sql.append("    RSK_RECORD.PROCESS_DATE_CLS, \n");
            sql.append("    RSK_RECORD.RSK_DOCUMENT_COMPLETED, \n");

            if (showTaskPlanningDetail) {
                sql.append("    RSK_TASK_PLAN.RSK_TASK_PLAN_PK, \n");
                sql.append("    RSK_TASK_PLAN.TPSN, \n");
                sql.append("    RSK_TASK_PLAN.RISK, \n");
                sql.append("    RSK_TASK_PLAN.PT_AREAS_OF_IMP, \n");
                sql.append("    RSK_TASK_PLAN.SEVERITY, \n");
                sql.append("    RSK_TASK_PLAN.LIKELIHOOD, \n");
                sql.append("    RSK_TASK_PLAN.RISK_IMPACT, \n");
                sql.append("    RSK_TASK_PLAN.RISK_RATIO, \n");
                sql.append("    RSK_TASK_PLAN.CA_REQUIRED, \n");
                sql.append("    RSK_TASK_PLAN.CANUMBER, \n");
                sql.append("    CORRECT.CA_STATUS, \n");
                sql.append("    RSK_TASK_PLAN.ACTION, \n");
                sql.append("    RSK_TASK_PLAN.RE_EVAL_SEVERITY, \n");
                sql.append("    RSK_TASK_PLAN.RE_EVAL_LIKELIHOOD, \n");
                sql.append("    RSK_TASK_PLAN.RE_EVAL_RISK_IMPACT, \n");
                sql.append("    RSK_TASK_PLAN.RE_EVAL_RISK_RATIO, \n");
                sql.append("    RSK_TASK_PLAN.TASK_COMPLETE, \n");
                sql.append("    RSK_TASK_PLAN.DATE_COMPLETED, \n");
                sql.append("    RSK_TASK_PLAN.COMPLETED_BY, \n");
                sql.append("    RSK_TASK_PLAN.REVISION AS RSK_TASK_PLAN_REVISION, \n");
                sql.append("    RSK_TASK_PLAN.WHO_MODIFIED AS RSK_TASK_PLAN_WHO_MOD, \n");
                sql.append("    RSK_TASK_PLAN.DATE_MODIFIED AS RSK_TASK_PLAN_DATE_MOD, \n");
                sql.append("    RSK_TASK_PLAN.ASSIGN_TO, \n");
                sql.append("    RSK_TASK_PLAN.OWNER AS RSK_TASK_PLAN_OWNER, \n");
                sql.append("    RSK_TASK_PLAN.DATE_ACTION_DUE, \n");
                sql.append("    RSK_TASK_PLAN.DATE_EXTENDED, \n");
                sql.append("    RSK_TASK_PLAN.EXTENDED_BY, \n");
                sql.append("    RSK_TASK_PLAN.NEXT_ESC_DATE AS RSK_TASK_PLAN_NEXT_ESC, \n");
                sql.append("    RSK_TASK_PLAN.LAST_ESC_LOGINID AS RSK_TASK_PLAN_LAST_ESC_L, \n");
                sql.append("    RSK_TASK_PLAN.LAST_ESC_DATE AS RSK_TASK_PLAN_LAST_ESC_D, \n");
                sql.append("    RSK_TASK_PLAN.TASK_SEQUENCE, \n");
                sql.append("    RSK_TASK_PLAN.ESCSN, \n");
            }


            sql.append("    RSK_TYPE_HIST.RISK_PRIORITY_MED_THRES, \n");
            sql.append("    RSK_TYPE_HIST.RISK_PRIORITY_HIGH_THRES, \n");
            sql.append("    RSK_TYPE_HIST.RISK_PRIORITY_EXTR_THRES, \n");
            sql.append("    RSK_TYPE_HIST.RISK_PRIORITY_LOW_COLOR, \n");
            sql.append("    RSK_TYPE_HIST.RISK_PRIORITY_MED_COLOR, \n");
            sql.append("    RSK_TYPE_HIST.RISK_PRIORITY_HIGH_COLOR, \n");
            sql.append("    RSK_TYPE_HIST.RISK_PRIORITY_EXTR_COLOR, \n");
            sql.append("    G_PROJECT.PROJECT_DESC \n");

            // handle selection additions here
            // TODO: we are not handling custom data in query builder properly
            // Only selecting those records but no database changes for RSK_CUSTOM_DATA in Q_JOIN
            for(SelectDTO s : selects) {
                sql.append(", \n");
                sql.append(s.getDbField());
                sql.append(" AS ");
                sql.append(s.getSelectAs());
            }
            sql.append(" \n");

            sql.append("FROM RSK_RECORD \n");
            for ( String join : qOptions.getJoins() ) {
                sql.append(join);
                sql.append("\n");
            }
            sql.append("INNER JOIN RSK_TYPE_HIST ON RSK_TYPE_HIST.\"TYPE\" = RSK_RECORD.RSK_TYPE \n");
            sql.append("       AND RSK_TYPE_HIST.TYPE_REV = RSK_RECORD.TYPE_REV \n");
            sql.append("       AND RSK_TYPE_HIST.BUSINESS_UNIT = RSK_RECORD.BUSINESS_UNIT \n");
            
            boolean taskPlanTableJoined = StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN RSK_TASK_PLAN ");
            if (showTaskPlanningDetail && !taskPlanTableJoined) {
                sql.append("LEFT JOIN RSK_TASK_PLAN RSK_TASK_PLAN ON RSK_RECORD.RSKSN = RSK_TASK_PLAN.RSKSN AND RSK_RECORD.BUSINESS_UNIT = RSK_TASK_PLAN.BUSINESS_UNIT \n");
            }
            sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (RSK_RECORD.RSK_WHO_RESP = AC_IDS1.LOGINID) \n");
            sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (RSK_RECORD.RSK_INSPECTOR = AC_IDS2.LOGINID) \n");
            sql.append("LEFT JOIN G_VENDOR ON (RSK_RECORD.RSK_SUPPLIER = G_VENDOR.V_NUMBER) \n");
            sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (RSK_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_CUSTOMER ON (RSK_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
            sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT IN (RSK_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = RSK_RECORD.RSK_PN AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");
            if (showTaskPlanningDetail && !taskPlanTableJoined) {
                sql.append("LEFT JOIN CORRECT ON RSK_TASK_PLAN.CANUMBER = CORRECT.CANUMBER AND RSK_TASK_PLAN.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            }
            sql.append("LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = RSK_RECORD.RSK_PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n" );
            sql.append("WHERE 1=1 \n");
            boolean getRecordWithOnlyRsksnCondition = rsksn != 0;
            if(getRecordWithOnlyRsksnCondition) {
                sql.append(" AND (RSK_RECORD.RSKSN = :rsksn) \n");
            } else {
                if(rsksnList == null){
                    sql.append(" AND (RSK_RECORD.RSK_TYPE IN (:rskTypes)) \n");
                }else{
                    sql.append(" AND (RSK_RECORD.RSKSN IN (:rsksnList)) \n");
                }
                if (!StringHelper.stringListHasSubstring(qOptions.getCriteria(), "RSK_RECORD.RSK_STATUS") &&
                        !StringHelper.stringListHasSubstring(qOptions.getCriteria(), "RSK_RECORD.RSKNUMBER =")
                ) {
                    sql.append("AND (RSK_RECORD.RSK_STATUS <> 'VD') \n");
                }
                if (!isNull(customer) && !customer.isEmpty()) {
                    sql.append("AND (RSK_RECORD.CUSTOMER_NUMBER = :customer) \n");
                }

                for (String crit : qOptions.getCriteria()) {
                    sql.append(crit);
                    if (!crit.isEmpty()) {
                        sql.append("\n");
                    }
                }
            }
            sql.append("AND (RSK_RECORD.BUSINESS_UNIT = :businessUnit) \n");
            if(isSupplierRestricted) {
                sql.append(" AND ( \n");
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("RSK_RECORD", "RSK_WHO_RESP",  siteCodeActivated, loginid, businessUnit));
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("RSK_RECORD", "RSK_TASK_PLAN", "RSKSN",
                        "ASSIGN_TO", "TASK_COMPLETE", "T", siteCodeActivated, loginid, businessUnit));
                sql.append(" )\n");
                sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "RSK_RECORD", "RSK_SUPPLIER", "SITE_CODE", siteCodeActivated));
            }


            sql.append(" ORDER BY RSK_RECORD.RSKSN \n");
            logger.debug("getRSKList: " + sql.toString());

            if(session == null) {
                session = sessionFactory.getCurrentSession();
            }

            NativeQuery query = session.createNativeQuery(sql.toString());
            if(limit > 0L) {
                query.setMaxResults(limit);
            }

            if(getRecordWithOnlyRsksnCondition) {
                query.setParameter("rsksn", rsksn);
            } else {

                if (!isNull(customer) && !customer.isEmpty()) {
                    query.setParameter("customer", customer);
                }

                if(rsksnList == null){
                    if(rskTypes.isEmpty()){
                        rskTypes.add("");
                    }
                    query.setParameterList("rskTypes", rskTypes);
                }else{
                    query.setParameterList("rsksnList", rsksnList);
                }

                Map<String, List> vars = qOptions.getLists();
                for ( String key : vars.keySet() ) {
                    query.setParameterList(key, vars.get(key));
                }

                Map<String, Date> dates = qOptions.getDates();
                for ( String key : dates.keySet() ) {
                    query.setParameter(key, dates.get(key));
                }
            }
            query.setParameter("businessUnit", businessUnit);
            query.setParameterList("buList", buList);

            List<Object[]> queryResponse = query.list();

            for (Object item[] : queryResponse) {
                response.add(new RskListResultDTO(item, selects, showTaskPlanningDetail, dateUtils));
            }
        }
        return response;
    }

    public RskRecord getRskRecordByRskSn(long rsksn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getRskRecordByRskSn(session, rsksn, businessUnit);
    }

    public RskRecord getRskRecordByRskSn(Session session, long rsksn, String businessUnit) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        RskRecord response = querySingle(session, RskRecord.class, queryConditionList);

        if(!isNullorEmpty(response.getCustomerNumber())) {
            List<String> businessUnitList = businessUnitDAO.getBusinessUnitList( businessUnit );
            GCustomer gCustomer = customerDAO.getCustomerRecord(response.getCustomerNumber(), businessUnitList);
            if(!isNull(gCustomer)) {
                response.setCustomerName(gCustomer.getCustomerName());
            }
        }

        if(response != null) {
            session.detach(response);
        }
        return response;
    }

    public List<RskTypeCaTypeRel> getRskTypeToCaTypeRelList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskTypeCaTypeRel.class, conditions);
    }

    public void updateRskRecord(RskRecord rskRecord) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            updateRskRecord(session, rskRecord);
            tx.commit();
        }catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveOrUpdateRskRecord(RskRecord rskRecord) {
        Session session = sessionFactory.getCurrentSession();
        updateRskRecord(session, rskRecord);
    }

    public void updateRskRecord(Session session, RskRecord rskRecord) {
        ZNextId zNextIdRsk;
        if(rskRecord.getRsksn() == 0){
            zNextIdRsk = getNext("RSK_RECORD", rskRecord.getBusinessUnit(), "RSKSN");
            rskRecord.setRsksn(zNextIdRsk.getNextId());
            String rsknumber = rskRecord.getRskType() + getPaddedRsksn(rskRecord.getRsksn());
            rskRecord.setRsknumber(rsknumber);
        }
        RskRecordHist rskRecordHist = new RskRecordHist();
        copyProperties(rskRecord, rskRecordHist);
        session.saveOrUpdate(rskRecord);
        session.save(rskRecordHist);
    }

    private String getPaddedRsksn(long aRsksn) {
        String rsksn = String.valueOf(aRsksn);
        String paddedRsksn = "00000000".substring(rsksn.length()) + rsksn;
        return paddedRsksn;
    }

    public List<RskTrackingReportResultDTO> getRskRecordsForTrackingReport(List<String> buList, RskTrackingReportRequestDTO req, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(512);

        sql.append("SELECT RSK_RECORD.RSKNUMBER, \n");
        sql.append("RSK_RECORD.RSK_STATUS, \n");
        sql.append("RSK_RECORD.OWNER, \n");
        sql.append("RSK_TASK_PLAN.TASK_SEQUENCE, \n");
        sql.append("RSK_TASK_PLAN.RISK, \n");
        sql.append("RSK_TASK_PLAN.PT_AREAS_OF_IMP, \n");
        sql.append("RSK_TASK_PLAN.RISK_IMPACT, \n");
        sql.append("RSK_TASK_PLAN.RISK_RATIO, \n");
        sql.append("RSK_TASK_PLAN.CANUMBER, \n");
        sql.append("CORRECT.CA_STATUS \n");

        sql.append("FROM RSK_RECORD \n");

        sql.append("LEFT JOIN RSK_TASK_PLAN ON \n");
        sql.append("(RSK_RECORD.RSKSN = RSK_TASK_PLAN.RSKSN AND \n");
        sql.append("RSK_RECORD.BUSINESS_UNIT = RSK_TASK_PLAN.BUSINESS_UNIT) \n");
        sql.append("LEFT JOIN CORRECT ON \n");
        sql.append("(CORRECT.CANUMBER = RSK_TASK_PLAN.CANUMBER AND \n");
        sql.append("CORRECT.BUSINESS_UNIT = RSK_TASK_PLAN.BUSINESS_UNIT) \n");

        sql.append("WHERE RSK_RECORD.BUSINESS_UNIT IN (:buList) \n");

        if (req.getRskTypeList() != null && !req.getRskTypeList().isEmpty()) {
            sql.append("AND RSK_RECORD.RSK_TYPE IN (:rskTypeList) \n");
        }

        if (req.getDateCreatedFrom() != null) {
            sql.append("AND RSK_RECORD.RSK_DATE_CREAT >= :dateCreatedFrom \n");
        }

        if (req.getDateCreatedTo() != null) {
            sql.append("AND RSK_RECORD.RSK_DATE_CREAT <= :dateCreatedTo \n");
        }

        if (req.getDateDueFrom() != null) {
            sql.append("AND RSK_RECORD.DUE_DATE >= :dateDueFrom \n");
        }

        if (req.getDateDueTo() != null) {
            sql.append("AND RSK_RECORD.DUE_DATE <= :dateDueTo \n");
        }

        if (req.getRskStatusList() != null && !req.getRskStatusList().isEmpty()) {
            sql.append("AND RSK_RECORD.RSK_STATUS IN (:rskStatusList) \n");
        }

        if (StringUtils.isNotEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_PN LIKE :partNumber \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_PN = :partNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPlanner())) {
            if (req.getPlanner().contains("%") || req.getPlanner().contains("_")) {
                sql.append("AND RSK_RECORD.PLANNER LIKE :planner \n");
            } else {
                sql.append("AND RSK_RECORD.PLANNER = :planner \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getModelNumber())) {
            if (req.getModelNumber().contains("%") || req.getModelNumber().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_MODEL_NUMBER LIKE :modelNumber \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_MODEL_NUMBER = :modelNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getOwner())) {
            if (req.getOwner().contains("%") || req.getOwner().contains("_")) {
                sql.append("AND RSK_RECORD.OWNER LIKE :owner \n");
            } else {
                sql.append("AND RSK_RECORD.OWNER = :owner \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getCustomer())) {
            if (req.getCustomer().contains("%") || req.getCustomer().contains("_")) {
                sql.append("AND RSK_RECORD.CUSTOMER_NUMBER LIKE :customer \n");
            } else {
                sql.append("AND RSK_RECORD.CUSTOMER_NUMBER = :customer \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSupplierNumber())) {
            if (req.getSupplierNumber().contains("%") || req.getSupplierNumber().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_SUPPLIER LIKE :supplierNumber \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_SUPPLIER = :supplierNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSiteCode())) {
            if (req.getSiteCode().contains("%") || req.getSiteCode().contains("_")) {
                sql.append("AND RSK_RECORD.SITE_CODE LIKE :siteCode \n");
            } else {
                sql.append("AND RSK_RECORD.SITE_CODE = :siteCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPoNumber())) {
            if (req.getPoNumber().contains("%") || req.getPoNumber().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_PO LIKE :poNumber \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_PO = :poNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPartCriticalityCode())) {
            if (req.getPartCriticalityCode().contains("%") || req.getPartCriticalityCode().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_PART_CRITICALITY LIKE :partCriticalityCode \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_PART_CRITICALITY = :partCriticalityCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_COMMODITY LIKE :commRefNum \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_COMMODITY = :commRefNum \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProductGroup())) {
            if (req.getProductGroup().contains("%") || req.getProductGroup().contains("_")) {
                sql.append("AND RSK_RECORD.PRODUCT_GROUP LIKE :productGroup \n");
            } else {
                sql.append("AND RSK_RECORD.PRODUCT_GROUP = :productGroup \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProgramCode())) {
            if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_PROGRAMCODE LIKE :programCode \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_PROGRAMCODE = :programCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSalesOrder())) {
            if (req.getSalesOrder().contains("%") || req.getSalesOrder().contains("_")) {
                sql.append("AND RSK_RECORD.SALES_ORDER_NUMBER LIKE :salesOrder \n");
            } else {
                sql.append("AND RSK_RECORD.SALES_ORDER_NUMBER = :salesOrder \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProject())) {
            if (req.getProject().contains("%") || req.getProject().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_PROJECT LIKE :project \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_PROJECT = :project \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getContract())) {
            if (req.getContract().contains("%") || req.getContract().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_CONTRACT LIKE :contract \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_CONTRACT = :contract \n");
            }
        }

        if (!isNull(req.getPoLine())) {
            sql.append("AND RSK_RECORD.RSK_LN = :poLine \n");
        }

        if (StringUtils.isNotEmpty(req.getPartBuyer())) {
            if (req.getPartBuyer().contains("%") || req.getPartBuyer().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_BUYER LIKE :rskBuyer \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_BUYER = :rskBuyer \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getRskDrawNum())) {
            if (req.getRskDrawNum().contains("%") || req.getRskDrawNum().contains("_")) {
                sql.append("AND RSK_RECORD.RSK_DRAW_NUM LIKE :rskDrawNum \n");
            } else {
                sql.append("AND RSK_RECORD.RSK_DRAW_NUM = :rskDrawNum \n");
            }
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "RSK_RECORD", "RSK_SUPPLIER", "SITE_CODE", activeBySiteCode));


        String groupBy = req.getGroupBy();
        switch (groupBy) {
            case "customer":
                sql.append("ORDER BY RSK_RECORD.CUSTOMER_NUMBER, ");
                break;
            case "drawingNumber":
                sql.append("ORDER BY RSK_RECORD.RSK_DRAW_NUM, ");
                break;
            case "owner":
                sql.append("ORDER BY RSK_RECORD.OWNER, ");
                break;
            case "partNumber":
                sql.append("ORDER BY RSK_RECORD.RSK_PN, ");
                break;
            case "risk":
                sql.append("ORDER BY RSK_TASK_PLAN.RISK, ");
                break;
            case "ptAreasOfImp":
                sql.append("ORDER BY RSK_TASK_PLAN.PT_AREAS_OF_IMP, ");
                break;
            case "riskRatio":
                sql.append("ORDER BY RSK_TASK_PLAN.RISK_RATIO, ");
                break;
            default:
                sql.append("ORDER BY RSK_RECORD.RSK_TYPE, ");
                break;
        }
        sql.append("RSK_RECORD.RSKNUMBER \n");

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);

        if (req.getRskTypeList() != null && !req.getRskTypeList().isEmpty()) {
            query.setParameterList("rskTypeList", req.getRskTypeList());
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

        if (req.getRskStatusList() != null && !req.getRskStatusList().isEmpty()) {
            query.setParameterList("rskStatusList", req.getRskStatusList());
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

        if (StringUtils.isNotEmpty(req.getSalesOrder())) {
            query.setParameter("salesOrder", req.getSalesOrder());
        }

        if (StringUtils.isNotEmpty(req.getProject())) {
            query.setParameter("project", req.getProject());
        }

        if (StringUtils.isNotEmpty(req.getContract())) {
            query.setParameter("contract", req.getContract());
        }

        if (!isNull(req.getPoLine())) {
            query.setParameter("poLine", req.getPoLine());
        }

        if (StringUtils.isNotEmpty(req.getPartBuyer())) {
            query.setParameter("rskBuyer", req.getPartBuyer());
        }

        if (StringUtils.isNotEmpty(req.getRskDrawNum())) {
            query.setParameter("rskDrawNum", req.getRskDrawNum());
        }

        List<Object[]> queryResponse = query.list();

        List<RskTrackingReportResultDTO> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            RskTrackingReportResultDTO dto = new RskTrackingReportResultDTO(item);
            response.add(dto);
        }

        return response;
    }

    public List<RskRecord> getRskRecordListForEscalation(String businessUnit) {
        List<String> rskStatusList = new ArrayList<>();
        rskStatusList.add("NEW");
        rskStatusList.add("WA");
        rskStatusList.add("WCL");
        rskStatusList.add("WP");
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.IN, "rskStatus", rskStatusList));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.NOT_NULL, "nextEscDate", null));
        return queryList(RskRecord.class, queryConditionList);
    }

    public List<RskAppr> getApprovalsForRskRecord(Session session, long rsksn, String businessUnit, boolean onlyOpen) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(onlyOpen) {
            queryConditionList.add(new QueryCondition(ConditionType.NULL, "approvalStatus", null));
            queryConditionList.add(new QueryCondition(ConditionType.NULL, "datetimeAppr", null));
        }
        return queryList(RskAppr.class, queryConditionList, session);
    }

    public void saveObject(Session session, Object object) {
        session.save(object);
    }

    public List<RskAppr> getRskApprovalsList(Long rsksn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "revision"));
        return queryList(RskAppr.class, conditions, orderConditions);
    }

    public List<RskAppr> getRskApprovalsByPresp(long rsksn, String presp, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));
        conditions.add(new QueryCondition(ConditionType.EQ, "presp", presp));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(RskAppr.class, conditions);
    }

    public List<RskAging> getRskActionHistoryList(long rsksn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));
        return queryList(RskAging.class, conditions, orders);
    }

    public List<RskPotAreaOfImpact> getPotentialAreasOfImpactList(PotentialAreasOfImpactRequestDTO req, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(!isNullorEmpty(req.getPotAreaOfImpactName())) {
            if(req.getPotAreaOfImpactName().contains("%") || req.getPotAreaOfImpactName().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "potAreaOfImpactName", req.getPotAreaOfImpactName()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "potAreaOfImpactName", req.getPotAreaOfImpactName()));
            }
        }
        if(!isNullorEmpty(req.getrStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getrStatus()));
        }
        if(req.getPotAreaOfImpactNameList() != null && req.getPotAreaOfImpactNameList().size() > 0) {
            conditions.add(new QueryCondition(ConditionType.IN, "potAreaOfImpactName", req.getPotAreaOfImpactNameList()));
        }
        return queryList(RskPotAreaOfImpact.class, conditions);
    }

    public RskPotAreaOfImpact getPotentialAreasOfImpact(long rskPotAreaOfImpactPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "rskPotAreaOfImpactPk", rskPotAreaOfImpactPk));
        return querySingle(RskPotAreaOfImpact.class, conditions);
    }

    public List<RskPotAreaOfImpact> getPotentialAreasOfImpactList(List<String> potAreaOfImpactName, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "potAreaOfImpactName", potAreaOfImpactName));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskPotAreaOfImpact.class, conditions);
    }

    public List<RskTypeRptTypeRel> getRskTypeToRptTypeRelList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RskTypeRptTypeRel.class, conditions);
    }

    public RskProcessReport getRskProcessReportRecordData(String rskRptType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rskRptType", rskRptType));
        return querySingle(RskProcessReport.class, conditions);
    }

    public List<RskAppr> getRskApprovals(long rsksn, String busUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));

        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));

        List<RskAppr> response = queryList(RskAppr.class, conditions, orderConditions);

        return response;
    }

    public List<RskAging> getRskActionHistory(long rsksn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));

        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));

        List<RskAging> actionHistory = queryList(RskAging.class, conditions, orderConditions);

        return actionHistory;
    }

    public List<RskTaskPlan> getRskTaskPlansFromDb(String businessUnit, long rsksn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));

        List<RskTaskPlan> taskPlanList = queryList(RskTaskPlan.class, conditions);

        return taskPlanList;
    }

    public void deleteRsk(Session session, String businessUnit, long rsksn) {
        NativeQuery query = session.createNativeQuery("DELETE FROM RSK_RECORD WHERE RSKSN = :rsksn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("rsksn", rsksn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createNativeQuery("DELETE FROM RSK_APPR WHERE RSKSN = :rsksn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("rsksn", rsksn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createNativeQuery("DELETE FROM RSK_CUSTOM_DATA WHERE RSKSN = :rsksn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("rsksn", rsksn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createNativeQuery("DELETE FROM RSK_RECORD_HIST WHERE RSKSN = :rsksn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("rsksn", rsksn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createNativeQuery("DELETE FROM RSK_SUBSCRIPTION_RELATION WHERE RSKSN = :rsksn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("rsksn", rsksn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createNativeQuery("DELETE FROM RSK_TASK_PLAN WHERE RSKSN = :rsksn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("rsksn", rsksn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createNativeQuery("DELETE FROM RSK_TASK_PLAN_HIST WHERE RSKSN = :rsksn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("rsksn", rsksn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }
}
