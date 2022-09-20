// LINT_TAG BBFEF5DEF4C374AB789842FA91BABD03CEB950EB572F8322C7261572545F43AC
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeAging;
import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeRecordHist;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.FmeListResultDTO;
import com.tiptech.tipqadatamodel.dto.FmeTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeTrackingReportResultDTO;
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

@Repository(value = "FailureModeEffectsDAO")
@Transactional
public class FailureModeEffectsDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(FailureModeEffectsDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<FmeListResultDTO> getFmeList(Session session, List<String> suppliers, String customer, String businessUnit,
                                             List<String> buList, List<String> fmeTypes, QueryOptionsDTO qOptions, int limit,
                                             long fmesn, List<Long> fmesnList) {
        return getFmeList(session, suppliers, customer, businessUnit, buList, fmeTypes, qOptions, limit, fmesn, fmesnList,
                null, "", false, false);
    }
    public List<FmeListResultDTO> getFmeList(Session session, List<String> suppliers, String customer, String businessUnit,
                                             List<String> buList, List<String> fmeTypes, QueryOptionsDTO qOptions, int limit,
                                             long fmesn, List<Long> fmesnList, Map<String, Set<String>> supplierSiteCodeMap, String loginid, boolean isSupplierRestricted, boolean siteCodeActivated) {

        List<FmeListResultDTO> response = new ArrayList<>();
        if(qOptions == null) {
            qOptions = new QueryOptionsDTO();
        }
        List<SelectDTO> selects = qOptions.getSelects();

        if (businessUnit != null) {
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT FME_RECORD.FMESN, \n");
            sql.append("    FME_RECORD.FMENUMBER, \n");
            sql.append("    FME_RECORD.FME_STATUS, \n");
            sql.append("    FME_RECORD.FME_SUMMARY, \n");
            sql.append("    FME_RECORD.FME_DATE_CREAT, \n");
            sql.append("    FME_RECORD.FME_INSPECTOR, \n");
            sql.append("    AC_IDS2.FIRSTNAME AS AUTHOR_FIRSTNAME,\n");
            sql.append("    AC_IDS2.LASTNAME AS AUTHOR_LASTNAME, \n");
            sql.append("    FME_RECORD.FME_WHO_RESP, \n");
            sql.append("    AC_IDS1.FIRSTNAME AS ASSIGNED_TO_FIRSTNAME, \n");
            sql.append("    AC_IDS1.LASTNAME AS ASSIGNED_TO_LASTNAME, \n");
            sql.append("    FME_RECORD.FME_PN, \n");
            sql.append("    G_ITEM_MASTER.PART_DESC, \n");
            sql.append("    FME_RECORD.FME_PN_REV, \n");
            sql.append("    FME_RECORD.FME_MODEL_NUMBER, \n");
            sql.append("    FME_RECORD.CUSTOMER_NUMBER, \n");
            sql.append("    G_CUSTOMER.CUSTOMER_NAME, \n");
            sql.append("    FME_RECORD.SALES_ORDER_NUMBER, \n");
            sql.append("    FME_RECORD.SALES_ORDER_LINE_NUMBER, \n");
            sql.append("    FME_RECORD.FME_SUPPLIER, \n");
            sql.append("    G_VENDOR.V_NAME, \n");
            sql.append("    FME_RECORD.SITE_CODE, \n");
            sql.append("    FME_RECORD.FME_SUP_PN, \n");
            sql.append("    FME_RECORD.FME_PO, \n");
            sql.append("    FME_RECORD.FME_LN, \n");
            sql.append("    FME_RECORD.RELEASE_NUM, \n");
            sql.append("    FME_RECORD.FME_DRAW_NUM, \n");
            sql.append("    FME_RECORD.FME_DRAW_REV, \n");
            sql.append("    FME_RECORD.FME_CONTRACT, \n");
            sql.append("    FME_RECORD.FME_PROJECT, \n");
            sql.append("    FME_RECORD.FME_PRIORITY, \n");
            sql.append("    FME_RECORD.FME_PROGRAMCODE, \n");
            sql.append("    FME_RECORD.FME_PART_CRITICALITY, \n");
            sql.append("    FME_RECORD.PRODUCT_GROUP, \n");
            sql.append("    FME_RECORD.PRODUCT_SUBGROUP, \n");
            sql.append("    FME_RECORD.MFG_PART_NUMBER, \n");
            sql.append("    FME_RECORD.PLANNER, \n");
            sql.append("    FME_RECORD.FME_BUYER, \n");
            sql.append("    FME_RECORD.NEXT_ESC_DATE, \n");
            sql.append("    FME_RECORD.LAST_ESC_LOGINID, \n");
            sql.append("    FME_RECORD.FME_REV, \n");
            sql.append("    FME_RECORD.FME_TYPE, \n");
            sql.append("    FME_RECORD.TYPE_REV, \n");
            sql.append("    FME_RECORD.REVISION, \n");
            sql.append("    FME_RECORD.WHO_MODIFIED, \n");
            sql.append("    FME_RECORD.DATE_MODIFIED, \n");
            sql.append("    FME_RECORD.BUSINESS_UNIT, \n");
            sql.append("    FME_RECORD.DUE_DATE, \n");
            sql.append("    FME_RECORD.OWNER, \n");
            sql.append("    FME_RECORD.SCHEDULE_STATUS, \n");
            sql.append("    FME_TASK_PLAN.FME_TASK_PLAN_PK, \n");
            sql.append("    FME_TASK_PLAN.TPSN, \n");
            sql.append("    FME_TASK_PLAN.ITEM, \n");
            sql.append("    FME_TASK_PLAN.FUNCTIONS, \n");
            sql.append("    FME_TASK_PLAN.REQUIREMENTS, \n");
            sql.append("    FME_TASK_PLAN.FAILURE_MODE, \n");
            sql.append("    FME_TASK_PLAN.EFFECTS, \n");
            sql.append("    FME_TASK_PLAN.SEVERITY, \n");
            sql.append("    FME_TASK_PLAN.CLASS, \n");
            sql.append("    FME_TASK_PLAN.CAUSES, \n");
            sql.append("    FME_TASK_PLAN.PREVENTION_CONTROL, \n");
            sql.append("    FME_TASK_PLAN.OCCURRENCE, \n");
            sql.append("    FME_TASK_PLAN.DETECTION_CONTROL, \n");
            sql.append("    FME_TASK_PLAN.DETECTION, \n");
            sql.append("    FME_TASK_PLAN.CA_REQUIRED, \n");
            sql.append("    FME_TASK_PLAN.CANUMBER, \n");
            sql.append("    FME_TASK_PLAN.RPN, \n");
            sql.append("    FME_TASK_PLAN.ACTION, \n");
            sql.append("    FME_TASK_PLAN.RE_EVAL_SEVERITY, \n");
            sql.append("    FME_TASK_PLAN.RE_EVAL_OCCURRENCE, \n");
            sql.append("    FME_TASK_PLAN.RE_EVAL_DETECTION, \n");
            sql.append("    FME_TASK_PLAN.RE_EVAL_RPN, \n");
            sql.append("    FME_TASK_PLAN.TASK_COMPLETE, \n");
            sql.append("    FME_TASK_PLAN.DATE_COMPLETED, \n");
            sql.append("    FME_TASK_PLAN.COMPLETED_BY, \n");
            sql.append("    FME_TASK_PLAN.REVISION AS FME_TASK_PLAN_REVISION, \n");
            sql.append("    FME_TASK_PLAN.WHO_MODIFIED AS FME_TASK_PLAN_WHO_MOD, \n");
            sql.append("    FME_TASK_PLAN.DATE_MODIFIED AS FME_TASK_PLAN_DATE_MOD, \n");
            sql.append("    FME_TASK_PLAN.ASSIGN_TO, \n");
            sql.append("    FME_TASK_PLAN.DATE_ACTION_DUE, \n");
            sql.append("    FME_TASK_PLAN.DATE_EXTENDED, \n");
            sql.append("    FME_TASK_PLAN.EXTENDED_BY, \n");
            sql.append("    FME_TASK_PLAN.NEXT_ESC_DATE AS FME_TASK_PLAN_NEXT_ESC, \n");
            sql.append("    FME_TASK_PLAN.LAST_ESC_LOGINID AS FME_TASK_PLAN_LAST_ESC_L, \n");
            sql.append("    FME_TASK_PLAN.LAST_ESC_DATE AS FME_TASK_PLAN_LAST_ESC_D, \n");
            sql.append("    FME_TASK_PLAN.TASK_SEQUENCE, \n");
            sql.append("    FME_TASK_PLAN.ESCSN, \n");
            sql.append("    FME_TYPE_HIST.RISK_PRIORITY_MED_THRES, \n");
            sql.append("    FME_TYPE_HIST.RISK_PRIORITY_HIGH_THRES, \n");
            sql.append("    FME_TYPE_HIST.RISK_PRIORITY_EXTR_THRES, \n");
            sql.append("    FME_TYPE_HIST.RISK_PRIORITY_LOW_COLOR, \n");
            sql.append("    FME_TYPE_HIST.RISK_PRIORITY_MED_COLOR, \n");
            sql.append("    FME_TYPE_HIST.RISK_PRIORITY_HIGH_COLOR, \n");
            sql.append("    FME_TYPE_HIST.RISK_PRIORITY_EXTR_COLOR, \n");
            sql.append("    G_PROJECT.PROJECT_DESC");
                    
            // handle selection additions here
            // TODO: we are not handling custom data in query builder properly
            // Only selecting those records but no database changes for FME_CUSTOM_DATA in Q_JOIN
            for(SelectDTO s : selects) {
                sql.append(", \n");
                sql.append(s.getDbField());
                sql.append(" AS ");
                sql.append(s.getSelectAs());
            }
            sql.append(" \n");

            sql.append("FROM FME_RECORD \n");
            sql.append("INNER JOIN FME_TYPE_HIST ON FME_TYPE_HIST.\"TYPE\" = FME_RECORD.FME_TYPE \n");
            sql.append("       AND FME_TYPE_HIST.TYPE_REV = FME_RECORD.TYPE_REV \n");
            sql.append("       AND FME_TYPE_HIST.BUSINESS_UNIT in (:buList) \n");
            for ( String join : qOptions.getJoins() ) {
                sql.append(join);
                sql.append("\n");
            }
            if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN FME_TASK_PLAN ")) {
                sql.append("LEFT JOIN FME_TASK_PLAN FME_TASK_PLAN ON FME_RECORD.FMESN = FME_TASK_PLAN.FMESN AND FME_RECORD.BUSINESS_UNIT = FME_TASK_PLAN.BUSINESS_UNIT \n");
            }
            sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (FME_RECORD.FME_WHO_RESP = AC_IDS1.LOGINID) \n");
            sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (FME_RECORD.FME_INSPECTOR = AC_IDS2.LOGINID) \n");
            sql.append("LEFT JOIN G_VENDOR ON (FME_RECORD.FME_SUPPLIER = G_VENDOR.V_NUMBER) \n");
            sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (FME_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_CUSTOMER ON (FME_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
            sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT IN (FME_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = FME_RECORD.FME_PN AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n" );
            sql.append("LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = FME_RECORD.FME_PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n" );
            sql.append("WHERE 1=1 \n");
            boolean getRecordWithOnlyFmesnCondition = fmesn != 0;
            if(getRecordWithOnlyFmesnCondition) {
                sql.append(" AND (FME_RECORD.FMESN = :fmesn) \n");
            } else {
                if(fmesnList == null){
                    sql.append(" AND (FME_RECORD.FME_TYPE IN (:fmeTypes)) \n");
                }else{
                    sql.append(" AND (FME_RECORD.FMESN IN (:fmesnList)) \n");
                }
                if (!StringHelper.stringListHasSubstring(qOptions.getCriteria(), "FME_RECORD.FME_STATUS") &&
                        !StringHelper.stringListHasSubstring(qOptions.getCriteria(), "FME_RECORD.FMENUMBER =")
                ) {
                    sql.append("AND (FME_RECORD.FME_STATUS <> 'VD') \n");
                }
                if (suppliers != null && !suppliers.isEmpty()) {
                    sql.append("AND (FME_RECORD.FME_SUPPLIER IN (:fmeSupplier)) \n");
                }
                if (!isNull(customer) && !customer.isEmpty()) {
                    sql.append("AND (FME_RECORD.CUSTOMER_NUMBER = :customer) \n");
                }

                for (String crit : qOptions.getCriteria()) {
                    sql.append(crit);
                    if (!crit.isEmpty()) {
                        sql.append("\n");
                    }
                }
            }
            sql.append("AND (FME_RECORD.BUSINESS_UNIT = :businessUnit) \n");
            if(isSupplierRestricted) {
                sql.append(" AND ( (\n");
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("FME_RECORD", "FME_WHO_RESP",  siteCodeActivated, loginid, businessUnit));
                sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "FME_RECORD", "FME_SUPPLIER", "SITE_CODE"));
                sql.append(" ) ");
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("FME_RECORD", "FME_TASK_PLAN", "FMESN",
                        "ASSIGN_TO", "TASK_COMPLETE", "T", siteCodeActivated, loginid, businessUnit));
                sql.append(" )\n");
            }

            sql.append("ORDER BY FME_RECORD.FMESN \n");
            logger.debug("getFMEList: " + sql.toString());

            if(session == null) {
                session = sessionFactory.getCurrentSession();
            }

            NativeQuery query = session.createNativeQuery(sql.toString());
            if(limit > 0L) {
                query.setMaxResults(limit);
            }

            if(getRecordWithOnlyFmesnCondition) {
                query.setParameter("fmesn", fmesn);
            } else {
                if (suppliers != null && !suppliers.isEmpty()) {
                    query.setParameterList("fmeSupplier", suppliers);
                }

                if (!isNull(customer) && !customer.isEmpty()) {
                    query.setParameter("customer", customer);
                }

                if(fmesnList == null){
                    if(fmeTypes.isEmpty()){
                        fmeTypes.add("");
                    }
                    query.setParameterList("fmeTypes", fmeTypes);
                }else{
                    query.setParameterList("fmesnList", fmesnList);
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
                response.add(new FmeListResultDTO(item, selects));
            }
        }
        return response;
    }

    public FmeRecord getFmeRecordByFmeSn(long fmesn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getFmeRecordByFmeSn(session, fmesn, businessUnit);
    }

    public FmeRecord getFmeRecordByFmeSn(Session session, long fmesn, String businessUnit) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        FmeRecord response = querySingle(session, FmeRecord.class, queryConditionList);
        if(response != null) {
            session.detach(response);
        }
        return response;
    }

    public void updateFmeRecord(FmeRecord fmeRecord) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            updateFmeRecord(session, fmeRecord);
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

    public void updateFmeRecord(Session session, FmeRecord fmeRecord) {
        ZNextId zNextIdFme;
        if(fmeRecord.getFmesn() == 0){
            zNextIdFme = getNext("FME_RECORD", fmeRecord.getBusinessUnit(), "FMESN");
            fmeRecord.setFmesn(zNextIdFme.getNextId());
            String fmenumber = fmeRecord.getFmeType() + getPaddedFmesn(fmeRecord.getFmesn());
            fmeRecord.setFmenumber(fmenumber);
        }
        FmeRecordHist fmeRecordHist = new FmeRecordHist();
        session.saveOrUpdate(fmeRecord);
        copyProperties(fmeRecord, fmeRecordHist);
        session.save(fmeRecordHist);
    }

    private String getPaddedFmesn(long aFmesn) {
        String fmesn = String.valueOf(aFmesn);
        String paddedFmesn = "00000000".substring(fmesn.length()) + fmesn;
        return paddedFmesn;
    }

    public List<FmeTrackingReportResultDTO> getFmeRecordsForTrackingReport(List<String> buList, FmeTrackingReportRequestDTO req) {
        StringBuilder sql = new StringBuilder(512);

        sql.append("SELECT FME_RECORD.FMENUMBER, \n");
        sql.append("FME_RECORD.FME_STATUS, \n");
        sql.append("FME_RECORD.OWNER, \n");
        sql.append("FME_RECORD.FME_PN, \n");
        sql.append("FME_TASK_PLAN.FUNCTIONS, \n");
        sql.append("FME_TASK_PLAN.FAILURE_MODE, \n");
        sql.append("FME_TASK_PLAN.CAUSES, \n");
        sql.append("FME_TASK_PLAN.RPN, \n");
        sql.append("FME_TASK_PLAN.CANUMBER, \n");
        sql.append("CORRECT.CA_STATUS \n");

        sql.append("FROM FME_RECORD \n");

        sql.append("LEFT JOIN G_ITEM_MASTER ON \n");
        sql.append("(FME_RECORD.FME_PN = G_ITEM_MASTER.PART_NUMBER AND \n");
        sql.append("G_ITEM_MASTER.BUSINESS_UNIT IN (:buList)) \n");
        sql.append("LEFT JOIN FME_TASK_PLAN ON \n");
        sql.append("(FME_TASK_PLAN.FMESN = FME_RECORD.FMESN AND \n");
        sql.append("FME_TASK_PLAN.BUSINESS_UNIT = FME_RECORD.BUSINESS_UNIT) \n");
        sql.append("LEFT JOIN CORRECT ON \n");
        sql.append("(CORRECT.CANUMBER = FME_TASK_PLAN.CANUMBER AND \n");
        sql.append("CORRECT.BUSINESS_UNIT = FME_TASK_PLAN.BUSINESS_UNIT) \n");

        sql.append("WHERE FME_RECORD.BUSINESS_UNIT IN (:buList) \n");

        if (req.getFmeTypeList() != null && !req.getFmeTypeList().isEmpty()) {
            sql.append("AND FME_RECORD.FME_TYPE IN (:fmeTypeList) \n");
        }

        if (req.getDateCreatedFrom() != null) {
            sql.append("AND FME_RECORD.FME_DATE_CREAT >= :dateCreatedFrom \n");
        }

        if (req.getDateCreatedTo() != null) {
            sql.append("AND FME_RECORD.FME_DATE_CREAT <= :dateCreatedTo \n");
        }

        if (req.getDateDueFrom() != null) {
            sql.append("AND FME_RECORD.DUE_DATE >= :dateDueFrom \n");
        }

        if (req.getDateDueTo() != null) {
            sql.append("AND FME_RECORD.DUE_DATE <= :dateDueTo \n");
        }

        if (req.getFmeStatusList() != null && !req.getFmeStatusList().isEmpty()) {
            sql.append("AND FME_RECORD.FME_STATUS IN (:fmeStatusList) \n");
        }

        if (StringUtils.isNotEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                sql.append("AND FME_RECORD.FME_PN LIKE :partNumber \n");
            } else {
                sql.append("AND FME_RECORD.FME_PN = :partNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPlanner())) {
            if (req.getPlanner().contains("%") || req.getPlanner().contains("_")) {
                sql.append("AND FME_RECORD.PLANNER LIKE :planner \n");
            } else {
                sql.append("AND FME_RECORD.PLANNER = :planner \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getModelNumber())) {
            if (req.getModelNumber().contains("%") || req.getModelNumber().contains("_")) {
                sql.append("AND FME_RECORD.FME_MODEL_NUMBER LIKE :modelNumber \n");
            } else {
                sql.append("AND FME_RECORD.FME_MODEL_NUMBER = :modelNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getOwner())) {
            if (req.getOwner().contains("%") || req.getOwner().contains("_")) {
                sql.append("AND FME_RECORD.OWNER LIKE :owner \n");
            } else {
                sql.append("AND FME_RECORD.OWNER = :owner \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getCustomer())) {
            if (req.getCustomer().contains("%") || req.getCustomer().contains("_")) {
                sql.append("AND FME_RECORD.CUSTOMER_NUMBER LIKE :customer \n");
            } else {
                sql.append("AND FME_RECORD.CUSTOMER_NUMBER = :customer \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSupplierNumber())) {
            if (req.getSupplierNumber().contains("%") || req.getSupplierNumber().contains("_")) {
                sql.append("AND FME_RECORD.FME_SUPPLIER LIKE :supplierNumber \n");
            } else {
                sql.append("AND FME_RECORD.FME_SUPPLIER = :supplierNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSiteCode())) {
            if (req.getSiteCode().contains("%") || req.getSiteCode().contains("_")) {
                sql.append("AND FME_RECORD.SITE_CODE LIKE :siteCode \n");
            } else {
                sql.append("AND FME_RECORD.SITE_CODE = :siteCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPoNumber())) {
            if (req.getPoNumber().contains("%") || req.getPoNumber().contains("_")) {
                sql.append("AND FME_RECORD.FME_PO LIKE :poNumber \n");
            } else {
                sql.append("AND FME_RECORD.FME_PO = :poNumber \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPartCriticalityCode())) {
            if (req.getPartCriticalityCode().contains("%") || req.getPartCriticalityCode().contains("_")) {
                sql.append("AND FME_RECORD.FME_PART_CRITICALITY LIKE :partCriticalityCode \n");
            } else {
                sql.append("AND FME_RECORD.FME_PART_CRITICALITY = :partCriticalityCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                sql.append("AND FME_RECORD.FME_COMMODITY LIKE :commRefNum \n");
            } else {
                sql.append("AND FME_RECORD.FME_COMMODITY = :commRefNum \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProductGroup())) {
            if (req.getProductGroup().contains("%") || req.getProductGroup().contains("_")) {
                sql.append("AND FME_RECORD.PRODUCT_GROUP LIKE :productGroup \n");
            } else {
                sql.append("AND FME_RECORD.PRODUCT_GROUP = :productGroup \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProgramCode())) {
            if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                sql.append("AND FME_RECORD.FME_PROGRAMCODE LIKE :programCode \n");
            } else {
                sql.append("AND FME_RECORD.FME_PROGRAMCODE = :programCode \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getSalesOrder())) {
            if (req.getSalesOrder().contains("%") || req.getSalesOrder().contains("_")) {
                sql.append("AND FME_RECORD.SALES_ORDER_NUMBER LIKE :salesOrder \n");
            } else {
                sql.append("AND FME_RECORD.SALES_ORDER_NUMBER = :salesOrder \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getProject())) {
            if (req.getProject().contains("%") || req.getProject().contains("_")) {
                sql.append("AND FME_RECORD.FME_PROJECT LIKE :project \n");
            } else {
                sql.append("AND FME_RECORD.FME_PROJECT = :project \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getContract())) {
            if (req.getContract().contains("%") || req.getContract().contains("_")) {
                sql.append("AND FME_RECORD.FME_CONTRACT LIKE :contract \n");
            } else {
                sql.append("AND FME_RECORD.FME_CONTRACT = :contract \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getPoLine())) {
            sql.append("AND FME_RECORD.FME_LN = :poLine \n");
        }

        if (StringUtils.isNotEmpty(req.getPartBuyer())) {
            if (req.getPartBuyer().contains("%") || req.getPartBuyer().contains("_")) {
                sql.append("AND FME_RECORD.FME_BUYER LIKE :fmeBuyer \n");
            } else {
                sql.append("AND FME_RECORD.FME_BUYER = :fmeBuyer \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getFmeDrawNum())) {
            if (req.getFmeDrawNum().contains("%") || req.getFmeDrawNum().contains("_")) {
                sql.append("AND FME_RECORD.FME_DRAW_NUM LIKE :fmeDrawNum \n");
            } else {
                sql.append("AND FME_RECORD.FME_DRAW_NUM = :fmeDrawNum \n");
            }
        }

        if (StringUtils.isNotEmpty(req.getFmePriority())) {
            if (req.getFmePriority().contains("%") || req.getFmePriority().contains("_")) {
                sql.append("AND FME_RECORD.FME_PRIORITY LIKE :fmePriority \n");
            } else {
                sql.append("AND FME_RECORD.FME_PRIORITY = :fmePriority \n");
            }
        }
        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "FME_RECORD", "FME_SUPPLIER", "SITE_CODE"));


        String groupBy = req.getGroupBy();
        switch (groupBy) {
            case "fmeType":
                sql.append("ORDER BY FME_RECORD.FME_TYPE, ");
                break;
            case "customer":
                sql.append("ORDER BY FME_RECORD.CUSTOMER_NUMBER, ");
                break;
            case "drawingNumber":
                sql.append("ORDER BY FME_RECORD.FME_DRAW_NUM, ");
                break;
            case "owner":
                sql.append("ORDER BY FME_RECORD.OWNER, ");
                break;
            case "partNumber":
                sql.append("ORDER BY FME_RECORD.FME_PN, ");
                break;
            case "supplierNumber":
                sql.append("ORDER BY FME_RECORD.FME_SUPPLIER, ");
                break;
            default:
                sql.append("ORDER BY FME_RECORD.SCHEDULE_STATUS, ");
                break;
        }
        sql.append("FME_RECORD.FMENUMBER \n");

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);

        if (req.getFmeTypeList() != null && !req.getFmeTypeList().isEmpty()) {
            query.setParameterList("fmeTypeList", req.getFmeTypeList());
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

        if (req.getFmeStatusList() != null && !req.getFmeStatusList().isEmpty()) {
            query.setParameterList("fmeStatusList", req.getFmeStatusList());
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

        if (StringUtils.isNotEmpty(req.getPoLine())) {
            query.setParameter("poLine", req.getPoLine());
        }

        if (StringUtils.isNotEmpty(req.getPartBuyer())) {
            query.setParameter("fmeBuyer", req.getPartBuyer());
        }

        if (StringUtils.isNotEmpty(req.getFmeDrawNum())) {
            query.setParameter("fmeDrawNum", req.getFmeDrawNum());
        }

        if (StringUtils.isNotEmpty(req.getFmePriority())) {
            query.setParameter("fmePriority", req.getFmePriority());
        }

        List<Object[]> queryResponse = query.list();

        List<FmeTrackingReportResultDTO> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            FmeTrackingReportResultDTO dto = new FmeTrackingReportResultDTO(item);
            response.add(dto);
        }

        return response;
    }

    public List<FmeRecord> getFmeRecordListForEscalation(String businessUnit) {
        List<String> fmeStatusList = new ArrayList<>();
        fmeStatusList.add("NEW");
        fmeStatusList.add("WA");
        fmeStatusList.add("WCL");
        fmeStatusList.add("WP");
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.IN, "fmeStatus", fmeStatusList));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.NOT_NULL, "nextEscDate", null));
        return queryList(FmeRecord.class, queryConditionList);
    }

    public List<FmeAppr> getApprovalsForFmeRecord(Session session, long fmesn, String businessUnit, boolean onlyOpen) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(onlyOpen) {
            queryConditionList.add(new QueryCondition(ConditionType.NULL, "approvalStatus", null));
            queryConditionList.add(new QueryCondition(ConditionType.NULL, "datetimeAppr", null));
        }
        return queryList(FmeAppr.class, queryConditionList, session);
    }

    public void saveObject(Session session, Object object) {
        session.save(object);
    }

    public List<FmeAppr> getFmeApprovalsList(Long fmesn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "revision"));
        return queryList(FmeAppr.class, conditions, orderConditions);
    }

    public List<FmeAppr> getFmeApprovalsByPresp(long fmesn, String presp, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));
        conditions.add(new QueryCondition(ConditionType.EQ, "presp", presp));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(FmeAppr.class, conditions);
    }

    public List<FmeAging> getFmeActionHistoryList(long fmesn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));
        return queryList(FmeAging.class, conditions, orders);
    }

    public List<FmeTypeRptTypeRel> getFmeTypeToRptTypeRelList(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(FmeTypeRptTypeRel.class, conditions);
    }

    public FmeProcessReport getFmeProcessReportRecordData(String fmeRptType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmeRptType", fmeRptType));
        return querySingle(FmeProcessReport.class, conditions);
    }

    public List<FmeAppr> getFmeApprovals(long fmesn, String busUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));

        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));

        List<FmeAppr> response = queryList(FmeAppr.class, conditions, orderConditions);

        return response;
    }

    public List<FmeAging> getFmeActionHistory(long fmesn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));

        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));

        List<FmeAging> actionHistory = queryList(FmeAging.class, conditions, orderConditions);

        return actionHistory;
    }

    public List<FmeTaskPlan> getFmeTaskPlansFromDb(String businessUnit, long fmesn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));

        List<FmeTaskPlan> taskPlanList = queryList(FmeTaskPlan.class, conditions);

        return taskPlanList;
    }

    public void deleteFme(Session session, String businessUnit, long fmesn) {
        SQLQuery query = session.createSQLQuery("DELETE FROM FME_RECORD WHERE FMESN = :fmesn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("fmesn", fmesn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM FME_APPR WHERE FMESN = :fmesn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("fmesn", fmesn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM FME_CUSTOM_DATA WHERE FMESN = :fmesn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("fmesn", fmesn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM FME_RECORD_HIST WHERE FMESN = :fmesn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("fmesn", fmesn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM FME_SUBSCRIPTION_RELATION WHERE FMESN = :fmesn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("fmesn", fmesn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM FME_TASK_PLAN WHERE FMESN = :fmesn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("fmesn", fmesn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

        query = session.createSQLQuery("DELETE FROM FME_TASK_PLAN_HIST WHERE FMESN = :fmesn AND BUSINESS_UNIT = :businessUnit");
        query.setParameter("fmesn", fmesn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }
}
