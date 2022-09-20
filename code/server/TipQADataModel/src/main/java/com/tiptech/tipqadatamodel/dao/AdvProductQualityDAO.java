// LINT_TAG E86829A2C6E110AEA019AF3D83CE34CAB648526A43F56CF27B00125984C8A30D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqAging;
import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqRecordHist;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.ApqTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqTrackingReportResultDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.SQLQuery;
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
import static java.util.Objects.isNull;

@Repository(value = "AdvProductQualityDAO")
@Transactional
public class AdvProductQualityDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(AdvProductQualityDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilDAO utilDAO;

    public List<ApqListResultDTO> getApqList(Session session, List<String> suppliers, String customer, String businessUnit,
                                             List<String> buList, List<String> apqTypes, QueryOptionsDTO qOptions,
                                             int limit, long apqsn, List<Long> apqsnList, boolean showTaskPlanningDetail) {
        return getApqList(session, suppliers, customer, businessUnit, buList, apqTypes, qOptions, limit, apqsn,
                apqsnList, showTaskPlanningDetail, null, "", false, false);
    }

    public List<ApqListResultDTO> getApqList(Session session, List<String> suppliers, String customer, String businessUnit,
                                             List<String> buList, List<String> apqTypes, QueryOptionsDTO qOptions, int limit,
                                             long apqsn, List<Long> apqsnList, boolean showTaskPlanningDetail, Map<String, Set<String>> supplierSiteCodeMap,
                                             String loginid, boolean isSupplierRestricted, boolean siteCodeActivated) {

        List<ApqListResultDTO> response = new ArrayList<>();
        if(qOptions == null) {
            qOptions = new QueryOptionsDTO();
        }
        List<SelectDTO> selects = qOptions.getSelects();

        if (businessUnit != null) {
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT DISTINCT APQ_RECORD.APQSN, \n");
            sql.append("    APQ_RECORD.APQNUMBER, \n");
            sql.append("    APQ_RECORD.APQ_STATUS, \n");
            sql.append("    APQ_RECORD.APQ_SUMMARY, \n");
            sql.append("    APQ_RECORD.APQ_DATE_CREAT, \n");
            sql.append("    APQ_RECORD.APQ_INSPECTOR, \n");
            sql.append("    AC_IDS2.FIRSTNAME AS AUTHOR_FIRSTNAME,\n");
            sql.append("    AC_IDS2.LASTNAME AS AUTHOR_LASTNAME, \n");
            sql.append("    APQ_RECORD.APQ_WHO_RESP, \n");
            sql.append("    AC_IDS1.FIRSTNAME AS ASSIGNED_TO_FIRSTNAME, \n");
            sql.append("    AC_IDS1.LASTNAME AS ASSIGNED_TO_LASTNAME, \n");
            sql.append("    APQ_RECORD.APQ_PN, \n");
            sql.append("    G_ITEM_MASTER.PART_DESC, \n");
            sql.append("    APQ_RECORD.APQ_PN_REV, \n");
            sql.append("    APQ_RECORD.APQ_MODEL_NUMBER, \n");
            sql.append("    APQ_RECORD.CUSTOMER_NUMBER, \n");
            sql.append("    G_CUSTOMER.CUSTOMER_NAME, \n");
            sql.append("    APQ_RECORD.SALES_ORDER_NUMBER, \n");
            sql.append("    APQ_RECORD.SALES_ORDER_LINE_NUMBER, \n");
            sql.append("    APQ_RECORD.APQ_SUPPLIER, \n");
            sql.append("    G_VENDOR.V_NAME, \n");
            sql.append("    APQ_RECORD.SITE_CODE, \n");
            sql.append("    APQ_RECORD.APQ_SUP_PN, \n");
            sql.append("    APQ_RECORD.APQ_PO, \n");
            sql.append("    APQ_RECORD.APQ_LN, \n");
            sql.append("    APQ_RECORD.RELEASE_NUM, \n");
            sql.append("    APQ_RECORD.APQ_DRAW_NUM, \n");
            sql.append("    APQ_RECORD.APQ_DRAW_REV, \n");
            sql.append("    APQ_RECORD.APQ_CONTRACT, \n");
            sql.append("    APQ_RECORD.APQ_PROJECT, \n");
            sql.append("    APQ_RECORD.APQ_PRIORITY, \n");
            sql.append("    APQ_RECORD.APQ_PROGRAMCODE, \n");
            sql.append("    APQ_RECORD.APQ_PART_CRITICALITY, \n");
            sql.append("    APQ_RECORD.PRODUCT_GROUP, \n");
            sql.append("    APQ_RECORD.PRODUCT_SUBGROUP, \n");
            sql.append("    APQ_RECORD.MFG_PART_NUMBER, \n");
            sql.append("    APQ_RECORD.PLANNER, \n");
            sql.append("    APQ_RECORD.APQ_BUYER, \n");
            sql.append("    APQ_RECORD.NEXT_ESC_DATE, \n");
            sql.append("    APQ_RECORD.LAST_ESC_LOGINID, \n");
            sql.append("    APQ_RECORD.APQ_REV, \n");
            sql.append("    APQ_RECORD.APQ_TYPE, \n");
            sql.append("    APQ_RECORD.TYPE_REV, \n");
            sql.append("    APQ_RECORD.REVISION, \n");
            sql.append("    APQ_RECORD.WHO_MODIFIED, \n");
            sql.append("    APQ_RECORD.DATE_MODIFIED, \n");
            sql.append("    APQ_RECORD.BUSINESS_UNIT, \n");
            sql.append("    APQ_RECORD.DUE_DATE, \n");
            sql.append("    APQ_RECORD.OWNER, \n");
            sql.append("    APQ_RECORD.SCHEDULE_STATUS, \n");
            sql.append("    APQ_RECORD.APQ_EXTENSION, \n");
            sql.append("    APQ_RECORD.RISK_ASSESSMENT_LEVEL, \n");
            sql.append("    APQ_RECORD.RISK_COMPLETED_BY, \n");
            sql.append("    APQ_RECORD.DATE_RISK_COMPLETED, \n");
            sql.append("    APQ_RECORD.APQ_DOCUMENT_COMPLETED, \n");
            sql.append("    G_ITEM_MASTER.BUSINESS_UNIT as ITEM_MASTER_BU, \n");
            sql.append("    G_PROJECT.PROJECT_DESC\n ");

            if (showTaskPlanningDetail) {
                sql.append(", \n");
                sql.append("    APQ_TASK_PLAN.TASK_CODE, \n");
                sql.append("    APQ_TASK_PLAN.TASK_DESC, \n");
                sql.append("    APQ_TASK_PLAN.IS_TASK_PLAN_TEXT_REVISED, \n");
                sql.append("    APQ_TASK_PLAN.DATE_COMPLETED, \n");
                sql.append("    APQ_TASK_PLAN.COMPLETED_BY, \n");
                sql.append("    APQ_TASK_PLAN.REVISION AS TASK_PLAN_REVISION, \n");
                sql.append("    APQ_TASK_PLAN.WHO_MODIFIED AS TASK_PLAN_WHO_MODIFIED, \n");
                sql.append("    APQ_TASK_PLAN.DATE_MODIFIED AS TASK_PLAN_DATE_MODIFIED, \n");
                sql.append("    APQ_TASK_PLAN.ASSIGN_TO, \n");
                sql.append("    APQ_TASK_PLAN.DATE_ACTION_DUE, \n");
                sql.append("    APQ_TASK_PLAN.DATE_EXTENDED, \n");
                sql.append("    APQ_TASK_PLAN.EXTENDED_BY, \n");
                sql.append("    APQ_TASK_PLAN.NEXT_ESC_DATE AS TASK_PLAN_NEXT_ESC_DATE, \n");
                sql.append("    APQ_TASK_PLAN.LAST_ESC_LOGINID AS TASK_PLAN_LAST_ESC_LOGINID, \n");
                sql.append("    APQ_TASK_PLAN.TASK_SEQUENCE, \n");
                sql.append("    APQ_TASK_PLAN.IS_HEADER, \n");
                sql.append("    APQ_TASK_PLAN.PERCENT_COMPLETE, \n");
                sql.append("    APQ_TASK_PLAN.SCHEDULED_START_DATE, \n");
                sql.append("    APQ_TASK_PLAN.RISK_ASSESSMENT_LEVEL AS TSK_PLN_RSK_ASSESSMENT_LVL, \n");
                sql.append("    APQ_TASK_PLAN.DAYS_REQUIRED, \n");
                sql.append("    APQ_TASK_PLAN.SCHEDULE_STATUS TASK_PLAN_SCHEDULE_STATUS \n");
            }

            // handle selection additions here
            // TODO: we are not handling custom data in query builder properly
            // Only selecting those records but no database changes for APQ_CUSTOM_DATA in Q_JOIN
            for(SelectDTO s : selects) {
                sql.append(", \n");
                sql.append(s.getDbField());
                sql.append(" AS ");
                sql.append(s.getSelectAs());
            }
            sql.append(" \n");

            sql.append("FROM APQ_RECORD \n");
            boolean taskPlanTableJoined = false;

            for ( String join : qOptions.getJoins() ) {
                sql.append(join);
                sql.append("\n");
                taskPlanTableJoined = taskPlanTableJoined || join.contains("JOIN APQ_TASK_PLAN");
            }
            sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (APQ_RECORD.APQ_WHO_RESP = AC_IDS1.LOGINID) \n");
            sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (APQ_RECORD.APQ_INSPECTOR = AC_IDS2.LOGINID) \n");
            sql.append("LEFT JOIN G_VENDOR ON (APQ_RECORD.APQ_SUPPLIER = G_VENDOR.V_NUMBER) \n");
            sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (APQ_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_CUSTOMER ON (APQ_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
            sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT IN (APQ_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = APQ_RECORD.APQ_PN AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n" );
            sql.append("LEFT JOIN G_PROJECT G_PROJECT ON APQ_RECORD.APQ_PROJECT = G_PROJECT.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n");
            if (showTaskPlanningDetail && !taskPlanTableJoined) {
                sql.append("LEFT JOIN APQ_TASK_PLAN APQ_TASK_PLAN ON (APQ_RECORD.APQSN = APQ_TASK_PLAN.APQSN \n");
                sql.append("        AND APQ_RECORD.BUSINESS_UNIT = APQ_TASK_PLAN.BUSINESS_UNIT) \n");
            }
            sql.append("WHERE 1=1 \n");
            boolean getRecordWithOnlyApqsnCondition = apqsn != 0;
            if(getRecordWithOnlyApqsnCondition) {
                sql.append(" AND (APQ_RECORD.APQSN = :apqsn) \n");
            } else {
                if(apqsnList == null){
                    sql.append(" AND (APQ_RECORD.APQ_TYPE IN (:apqTypes)) \n");
                }else{
                    sql.append(" AND (APQ_RECORD.APQSN IN (:apqsnList)) \n");
                }
                if (!StringHelper.stringListHasSubstring(qOptions.getCriteria(), "APQ_RECORD.APQ_STATUS") &&
                        !StringHelper.stringListHasSubstring(qOptions.getCriteria(), "APQ_RECORD.APQNUMBER =")
                ) {
                    sql.append("AND (APQ_RECORD.APQ_STATUS <> 'VD') \n");
                }
                if (suppliers != null && !suppliers.isEmpty()) {
                    sql.append("AND (APQ_RECORD.APQ_SUPPLIER IN (:apqSupplier)) \n");
                }
                if (!isNull(customer) && !customer.isEmpty()) {
                    sql.append("AND (APQ_RECORD.CUSTOMER_NUMBER = :customer) \n");
                }

                for (String crit : qOptions.getCriteria()) {
                    sql.append(crit);
                    if (!crit.isEmpty()) {
                        sql.append("\n");
                    }
                }
            }
            sql.append("AND (APQ_RECORD.BUSINESS_UNIT = :businessUnit) \n");
            if(isSupplierRestricted) {
                sql.append(" AND ( (\n");
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("APQ_RECORD", "APQ_WHO_RESP",  siteCodeActivated, loginid, businessUnit));
                sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "APQ_RECORD", "APQ_SUPPLIER", "SITE_CODE"));
                sql.append(" ) ");
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("APQ_RECORD", "APQ_TASK_PLAN", "APQSN",
                        "ASSIGN_TO", "TASK_COMPLETE", "T", siteCodeActivated, loginid, businessUnit));
                sql.append(" )\n");
            }

            sql.append("ORDER BY APQ_RECORD.APQSN \n");
            logger.debug("getAPQList: " + sql.toString());

            if(session == null) {
                session = sessionFactory.getCurrentSession();
            }

            NativeQuery query = session.createNativeQuery(sql.toString());
            if(limit > 0L) {
                query.setMaxResults(limit);
            }

            if(getRecordWithOnlyApqsnCondition) {
                query.setParameter("apqsn", apqsn);
            } else {
                if (suppliers != null && !suppliers.isEmpty()) {
                    query.setParameterList("apqSupplier", suppliers);
                }

                if (!isNull(customer) && !customer.isEmpty()) {
                    query.setParameter("customer", customer);
                }

                if(apqsnList == null){
                    if(apqTypes.isEmpty()){
                        apqTypes.add("");
                    }
                    query.setParameterList("apqTypes", apqTypes);
                }else{
                    query.setParameterList("apqsnList", apqsnList);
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
                response.add(new ApqListResultDTO(item, selects, showTaskPlanningDetail));
            }

//            response = postProcesApqList(response, businessUnit);
        }
        return response;
    }

    // This function does not support detailed Task Planning Query
    // This function takes affect for records with Part Number where the Part Number exists in both Parent and Child BU.
    // But this case is considered invalid under general use case. Keeping the function for future reference for now.
//    private List<ApqListResultDTO> postProcesApqList(List<ApqListResultDTO> apqList, String businessUnit) {
//        List<ApqListResultDTO> processedList = new ArrayList<>();
//        Set<String> apqNumberList = new HashSet<>();
//
//        for (ApqListResultDTO apq : apqList) {
//            if (apqNumberList.contains(apq.getApqnumber())) {
//                if (businessUnit.equals(apq.getItemMasterBu())) {
//                    int index = IntStream.range(0, processedList.size())
//                            .filter(i -> processedList.get(i).getApqnumber().equals(apq.getApqnumber()))
//                            .findFirst()
//                            .orElse(-1);
//                    processedList.remove(index);
//                    processedList.add(apq);
//                }
//            } else {
//                processedList.add(apq);
//                apqNumberList.add(apq.getApqnumber());
//            }
//        }
//
//        processedList.sort((ApqListResultDTO a, ApqListResultDTO b) -> a.getApqsn() < b.getApqsn() ? -1: 1);
//
//        return  processedList;
//    }

    public ApqRecord getApqRecordByApqSn(long apqsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getApqRecordByApqSn(session, apqsn, businessUnit);
    }

    public ApqRecord getApqRecordByApqSn(Session session, long apqsn, String businessUnit) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        ApqRecord response = querySingle(session, ApqRecord.class, queryConditionList);
        if(response != null) {
            session.detach(response);
        }
        return response;
    }

    public void updateApqRecord(ApqRecord apqRecord) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            updateApqRecord(session, apqRecord);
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

    public void updateApqRecord(Session session, ApqRecord apqRecord) {
        ZNextId zNextIdApq;
        if(apqRecord.getApqsn() == 0){
            zNextIdApq = getNext("APQ_RECORD", apqRecord.getBusinessUnit(), "APQSN");
            apqRecord.setApqsn(zNextIdApq.getNextId());
            String apqnumber = apqRecord.getApqType() + getPaddedApqsn(apqRecord.getApqsn());
            apqRecord.setApqnumber(apqnumber);
        }
        ApqRecordHist apqRecordHist = new ApqRecordHist();
        copyProperties(apqRecord, apqRecordHist);
        session.saveOrUpdate(apqRecord);
        session.save(apqRecordHist);
    }

    private String getPaddedApqsn(long aApqsn) {
        String apqsn = String.valueOf(aApqsn);
        String paddedApqsn = "00000000".substring(apqsn.length()) + apqsn;
        return paddedApqsn;
    }

    public List<ApqTrackingReportResultDTO> getApqRecordsForTrackingReport(List<String> buList, ApqTrackingReportRequestDTO req) {
        StringBuilder sql = new StringBuilder(512);

        sql.append("SELECT APQ_RECORD.APQNUMBER, \n");
        sql.append("APQ_RECORD.APQ_STATUS, \n");
        sql.append("APQ_RECORD.OWNER, \n");
        sql.append("APQ_RECORD.DUE_DATE, \n");
        sql.append("APQ_RECORD.APQ_EXTENSION, \n");
        sql.append("APQ_RECORD.APQ_PN, \n");
        sql.append("G_ITEM_MASTER.PART_DESC, \n");
        sql.append("APQ_RECORD.SCHEDULE_STATUS \n");

        sql.append("FROM APQ_RECORD \n");

        sql.append("LEFT JOIN G_ITEM_MASTER ON \n");
        sql.append("(APQ_RECORD.APQ_PN = G_ITEM_MASTER.PART_NUMBER AND \n");
        sql.append("G_ITEM_MASTER.BUSINESS_UNIT IN (:buList)) \n");

        sql.append("WHERE APQ_RECORD.BUSINESS_UNIT IN (:buList) \n");

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "APQ_RECORD", "APQ_SUPPLIER", "SITE_CODE"));

        if (req.getApqTypeList() != null && !req.getApqTypeList().isEmpty()) {
            sql.append("AND APQ_RECORD.APQ_TYPE IN (:apqTypeList) \n");
        }

        if (req.getDateCreatedFrom() != null) {
            sql.append("AND APQ_RECORD.APQ_DATE_CREAT >= :dateCreatedFrom \n");
        }

        if (req.getDateCreatedTo() != null) {
            sql.append("AND APQ_RECORD.APQ_DATE_CREAT <= :dateCreatedTo \n");
        }

        if (req.getDateDueFrom() != null) {
            sql.append("AND APQ_RECORD.DUE_DATE >= :dateDueFrom \n");
        }

        if (req.getDateDueTo() != null) {
            sql.append("AND APQ_RECORD.DUE_DATE <= :dateDueTo \n");
        }

        if (req.getApqStatusList() != null && !req.getApqStatusList().isEmpty()) {
            sql.append("AND APQ_RECORD.APQ_STATUS IN (:apqStatusList) \n");
        }

        if (StringUtils.isNotEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_PN LIKE :partNumber \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_PN = :partNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPlanner())) {
            if (req.getPlanner().contains("%") || req.getPlanner().contains("_")) {
                sql.append("AND APQ_RECORD.PLANNER LIKE :planner \n");
            } else {
                sql.append("AND APQ_RECORD.PLANNER = :planner \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getModelNumber())) {
            if (req.getModelNumber().contains("%") || req.getModelNumber().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_MODEL_NUMBER LIKE :modelNumber \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_MODEL_NUMBER = :modelNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getWhoModified())) {
            if (req.getWhoModified().contains("%") || req.getWhoModified().contains("_")) {
                sql.append("AND APQ_RECORD.OWNER LIKE :owner \n");
            } else {
                sql.append("AND APQ_RECORD.OWNER = :owner \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getCustomer())) {
            if (req.getCustomer().contains("%") || req.getCustomer().contains("_")) {
                sql.append("AND APQ_RECORD.CUSTOMER_NUMBER LIKE :customer \n");
            } else {
                sql.append("AND APQ_RECORD.CUSTOMER_NUMBER = :customer \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSupplierNumber())) {
            if (req.getSupplierNumber().contains("%") || req.getSupplierNumber().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_SUPPLIER LIKE :supplierNumber \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_SUPPLIER = :supplierNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSiteCode())) {
            if (req.getSiteCode().contains("%") || req.getSiteCode().contains("_")) {
                sql.append("AND APQ_RECORD.SITE_CODE LIKE :siteCode \n");
            } else {
                sql.append("AND APQ_RECORD.SITE_CODE = :siteCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPoNumber())) {
            if (req.getPoNumber().contains("%") || req.getPoNumber().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_PO LIKE :poNumber \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_PO = :poNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPartCriticalityCode())) {
            if (req.getPartCriticalityCode().contains("%") || req.getPartCriticalityCode().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_PART_CRITICALITY LIKE :partCriticalityCode \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_PART_CRITICALITY = :partCriticalityCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_COMMODITY LIKE :commRefNum \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_COMMODITY = :commRefNum \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProductGroup())) {
            if (req.getProductGroup().contains("%") || req.getProductGroup().contains("_")) {
                sql.append("AND APQ_RECORD.PRODUCT_GROUP LIKE :productGroup \n");
            } else {
                sql.append("AND APQ_RECORD.PRODUCT_GROUP = :productGroup \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProgramCode())) {
            if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_PROGRAMCODE LIKE :programCode \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_PROGRAMCODE = :programCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSalesOrder())) {
            if (req.getSalesOrder().contains("%") || req.getSalesOrder().contains("_")) {
                sql.append("AND APQ_RECORD.SALES_ORDER_NUMBER LIKE :salesOrder \n");
            } else {
                sql.append("AND APQ_RECORD.SALES_ORDER_NUMBER = :salesOrder \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProject())) {
            if (req.getProject().contains("%") || req.getProject().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_PROJECT LIKE :project \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_PROJECT = :project \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getContract())) {
            if (req.getContract().contains("%") || req.getContract().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_CONTRACT LIKE :contract \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_CONTRACT = :contract \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPoLine())) {
            sql.append("AND APQ_RECORD.APQ_LN = :poLine \n");
        }

        if (StringUtils.isNotEmpty(req.getRiskAssessmentLevel())) {
            if (req.getRiskAssessmentLevel().contains("%") || req.getRiskAssessmentLevel().contains("_")) {
                sql.append("AND APQ_RECORD.RISK_ASSESSMENT_LEVEL LIKE :riskAssessmentLevel \n");
            } else {
                sql.append("AND APQ_RECORD.RISK_ASSESSMENT_LEVEL = :riskAssessmentLevel \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPartBuyer())) {
            if (req.getPartBuyer().contains("%") || req.getPartBuyer().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_BUYER LIKE :apqBuyer \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_BUYER = :apqBuyer \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getApqDrawNum())) {
            if (req.getApqDrawNum().contains("%") || req.getApqDrawNum().contains("_")) {
                sql.append("AND APQ_RECORD.APQ_DRAW_NUM LIKE :apqDrawNum \n");
            } else {
                sql.append("AND APQ_RECORD.APQ_DRAW_NUM = :apqDrawNum \n");
            }
        }

        String groupBy = req.getGroupBy();
        switch (groupBy) {
            case "apqType":
                sql.append("ORDER BY APQ_RECORD.APQ_TYPE, ");
                break;
            case "customer":
                sql.append("ORDER BY APQ_RECORD.CUSTOMER_NUMBER, ");
                break;
            case "drawingNumber":
                sql.append("ORDER BY APQ_RECORD.APQ_DRAW_NUM, ");
                break;
            case "owner":
                sql.append("ORDER BY APQ_RECORD.OWNER, ");
                break;
            case "partNumber":
                sql.append("ORDER BY APQ_RECORD.APQ_PN, ");
                break;
            case "riskAssessmentLevel":
                sql.append("ORDER BY APQ_RECORD.RISK_ASSESSMENT_LEVEL, ");
                break;
            case "supplierNumber":
                sql.append("ORDER BY APQ_RECORD.APQ_SUPPLIER, ");
                break;
            default:
                sql.append("ORDER BY APQ_RECORD.SCHEDULE_STATUS, ");
                break;
        }
        sql.append("APQ_RECORD.APQNUMBER \n");

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);

        if (req.getApqTypeList() != null && !req.getApqTypeList().isEmpty()) {
            query.setParameterList("apqTypeList", req.getApqTypeList());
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

        if (req.getApqStatusList() != null && !req.getApqStatusList().isEmpty()) {
            query.setParameterList("apqStatusList", req.getApqStatusList());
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

        if (StringUtils.isNotEmpty(req.getWhoModified())) {
            query.setParameter("owner", req.getWhoModified());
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

        if (StringUtils.isNotEmpty(req.getPoLine())) {
            query.setParameter("poLine", req.getPoLine());
        }

        if (StringUtils.isNotEmpty(req.getRiskAssessmentLevel())) {
            query.setParameter("riskAssessmentLevel", req.getRiskAssessmentLevel());
        }

        if (StringUtils.isNotEmpty(req.getPartBuyer())) {
            query.setParameter("apqBuyer", req.getPartBuyer());
        }

        if (StringUtils.isNotEmpty(req.getApqDrawNum())) {
            query.setParameter("apqDrawNum", req.getApqDrawNum());
        }

        List<Object[]> queryResponse = query.list();

        List<ApqTrackingReportResultDTO> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            ApqTrackingReportResultDTO dto = new ApqTrackingReportResultDTO(item);
            response.add(dto);
        }

        return response;
    }

    public List<ApqRecord> getApqRecordListForEscalation(String businessUnit) {
        List<String> apqStatusList = new ArrayList<>();
        apqStatusList.add("NEW");
        apqStatusList.add("WA");
        apqStatusList.add("WCL");
        apqStatusList.add("WP");
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.IN, "apqStatus", apqStatusList));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.NOT_NULL, "nextEscDate", null));
        return queryList(ApqRecord.class, queryConditionList);
    }

    public List<ApqAppr> getApprovalsForApqRecord(Session session, long apqsn, String businessUnit, boolean onlyOpen) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(onlyOpen) {
            queryConditionList.add(new QueryCondition(ConditionType.NULL, "approvalStatus", null));
            queryConditionList.add(new QueryCondition(ConditionType.NULL, "datetimeAppr", null));
        }
        return queryList(ApqAppr.class, queryConditionList, session);
    }

    public void saveObject(Session session, Object object) {
        session.save(object);
    }

    public List<ApqAppr> getApqApprovalsList(Long apqsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "revision"));
        return queryList(ApqAppr.class, conditions, orderConditions);
    }

    public List<ApqAppr> getApqApprovalsByPresp(long apqsn, String presp, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "presp", presp));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(ApqAppr.class, conditions);
    }

    public List<ApqAging> getApqActionHistoryList(long apqsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));
        return queryList(ApqAging.class, conditions, orders);
    }

    public List<ApqTypeRptTypeRel> getApqTypeToRptTypeRelList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ApqTypeRptTypeRel.class, conditions);
    }

    public ApqProcessReport getApqProcessReportRecordData(String apqRptType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqRptType", apqRptType));
        return querySingle(ApqProcessReport.class, conditions);
    }

    public List<ApqAppr> getApqApprovals(long apqsn, String busUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));

        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));

        List<ApqAppr> response = queryList(ApqAppr.class, conditions, orderConditions);

        return response;
    }

    public List<ApqAging> getApqActionHistory(long apqsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));

        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));

        List<ApqAging> actionHistory = queryList(ApqAging.class, conditions, orderConditions);

        return actionHistory;
    }

    public List<ApqTaskPlan> getApqTaskPlansFromDb(String businessUnit, long apqsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));

        List<ApqTaskPlan> taskPlanList = queryList(ApqTaskPlan.class, conditions);

        return taskPlanList;
    }

    public void deleteApq(Session session, String businessUnit, long apqsn) {
        SQLQuery query = session.createSQLQuery("DELETE FROM APQ_RECORD WHERE APQSN = :apqsn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("apqsn", apqsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM APQ_APPR WHERE APQSN = :apqsn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("apqsn", apqsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM APQ_CUSTOM_DATA WHERE APQSN = :apqsn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("apqsn", apqsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM APQ_RECORD_HIST WHERE APQSN = :apqsn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("apqsn", apqsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM APQ_SUBSCRIPTION_RELATION WHERE APQSN = :apqsn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("apqsn", apqsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM APQ_TASK_PLAN WHERE APQSN = :apqsn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("apqsn", apqsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM APQ_TASK_PLAN_HIST WHERE APQSN = :apqsn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("apqsn", apqsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }

    public List<ApqRecord> getApqRecordsForScheduleStatusUpdate(Date date) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT ar.* \n");
        sql.append(" FROM \n");
        sql.append(" 	APQ_RECORD ar \n");
        sql.append(" LEFT JOIN APQ_TYPE_HIST ath ON \n");
        sql.append(" 	ath.TYPE = ar.APQ_TYPE \n");
        sql.append(" 	AND ath.TYPE_REV = ar.TYPE_REV \n");
        sql.append(" 	AND ath.BUSINESS_UNIT = ar.BUSINESS_UNIT \n");
        sql.append(" WHERE \n");
        sql.append(" 	ath.SCHEDULE_AUTOMATION = 'A' \n");
        sql.append(" 	AND ath.NEXT_RUN_DATE <= :date \n");
        sql.append(" 	AND ar.APQ_STATUS = 'WP' \n");
        sql.append(" 	AND ar.SCHEDULE_STATUS != 'Suspended' \n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(ApqRecord.class);
        query.setParameter("date", date);
        List<ApqRecord> apqRecordList = query.list();
        if (!isNull(apqRecordList)) {
            for (ApqRecord apqRecord : apqRecordList) {
                session.detach(apqRecord);
            }
        }
        return apqRecordList;
    }

    public void updateApqRecordList(List <ApqRecord> apqRecordList) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            for (ApqRecord apqRecord : apqRecordList) {
                updateApqRecord(session, apqRecord);
            }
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
}
