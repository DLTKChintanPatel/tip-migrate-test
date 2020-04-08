// LINT_TAG CE92550A1C38CF31B11F9A7583A8095BD0D1D6ED685E8C5D30F6077BD93C4048
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SupplierCaTransaction;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */
@Repository(value = "SupplierPerformanceCaDAO")
@Transactional
public class SupplierPerformanceCaDAO {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceRIQualityDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    SrSetupDAO srSetupDao;
    
    @Autowired
    DateUtils dateUtils;
     
    private StringBuilder getSetupSql(EnumTypes.CA_PENALTY_TYPES penaltyType, String statusRate, String useCauseCode) {
        if (isNull(penaltyType)) {
            // Do nothing, this is just to avoid a lint issue
        }
        StringBuilder response = new StringBuilder(2048);
        response.append(" AND (C.CA_TYPE = T.TYPE) AND (C.TYPE_REV = T.TYPE_REV) AND (C.BUSINESS_UNIT = T.BUSINESS_UNIT) AND (T.APPLIES_TO_SR = 'T') ");
        if ("WCA".equals(statusRate)) {
            response.append(" AND (C.CA_STATUS IN ('WCA', 'WA', 'WFL', 'WCL', 'CLS')) ");  //Waiting Corrective Action and up...
        } else if ("WA".equals(statusRate)) {
            response.append(" AND (C.CA_STATUS IN ('WA', 'WFL', 'WCL', 'CLS')) ");  //Waiting Approval and up...
        } else if("WFL".equals(statusRate)) {
            response.append(" AND (C.CA_STATUS IN ('WFL', 'WCL', 'CLS')) ");  //Waiting Follow Up and up...
        } else if("WCL".equals(statusRate)) {
            response.append(" AND (C.CA_STATUS IN ('WCL', 'CLS')) ");  //Waiting Closure and up...
        } else if("CLS".equals(statusRate)) {
            response.append(" AND (C.CA_STATUS IN ('CLS')) ");  //Closure
        }
        
        if ("WCA".equals(statusRate)) {
            response.append(" AND C.PROCESS_DATE_DIS >= :startDateOfMonth ");
            response.append(" AND C.PROCESS_DATE_DIS <= :endDateOfMonth ");
        } else if ("WA".equals(statusRate)) {
            response.append(" AND C.PROCESS_DATE_CCA >= :startDateOfMonth ");
            response.append(" AND C.PROCESS_DATE_CCA <= :endDateOfMonth ");
        } else if("WFL".equals(statusRate)) {
            response.append(" AND C.PROCESS_DATE_APPR >= :startDateOfMonth ");
            response.append(" AND C.PROCESS_DATE_APPR <= :endDateOfMonth ");
        } else if("WCL".equals(statusRate)) {
            response.append(" AND C.PROCESS_DATE_FLW >= :startDateOfMonth ");
            response.append(" AND C.PROCESS_DATE_FLW <= :endDateOfMonth ");
        } else if("CLS".equals(statusRate)) {
            response.append(" AND C.PROCESS_DATE_CLS >= :startDateOfMonth ");
            response.append(" AND C.PROCESS_DATE_CLS <= :endDateOfMonth ");
        }
//        switch(penaltyType) {
//            case CA_CREATED:
//                if ("WCA".equals(statusRate)) {
//                    response.append(" AND C.PROCESS_DATE_DIS >= :startDateOfMonth ");
//                    response.append(" AND C.PROCESS_DATE_DIS <= :endDateOfMonth ");
//                } else if ("WA".equals(statusRate)) {
//                    response.append(" AND C.PROCESS_DATE_CCA >= :startDateOfMonth ");
//                    response.append(" AND C.PROCESS_DATE_CCA <= :endDateOfMonth ");
//                } else if("WFL".equals(statusRate)) {
//                    response.append(" AND C.PROCESS_DATE_APPR >= :startDateOfMonth ");
//                    response.append(" AND C.PROCESS_DATE_APPR <= :endDateOfMonth ");
//                } else if("WCL".equals(statusRate)) {
//                    response.append(" AND C.PROCESS_DATE_FLW >= :startDateOfMonth ");
//                    response.append(" AND C.PROCESS_DATE_FLW <= :endDateOfMonth ");
//                } else if("CLS".equals(statusRate)) {
//                    response.append(" AND C.PROCESS_DATE_CLS >= :startDateOfMonth ");
//                    response.append(" AND C.PROCESS_DATE_CLS <= :endDateOfMonth ");
//                }
//                break;
//            case LATE_RESPONSE:
////                String targetDate = "(CASE" +
////                            "  WHEN T.USE_DATE_RESPONSE_RECEIVED = 'T' THEN C.DATE_RESPONSE_RECEIVED" +
////                            "  ELSE C.PROCESS_DATE_CCA" +
////                            " END)";
//                String targetDate = "(CASE" +
//                            "  WHEN C.CA_EXTENSION IS NOT NULL THEN C.CA_EXTENSION" +
//                            "  ELSE C.CA_DATE_REQ" +
//                            " END)";
//                response.append(String.format(" AND ((%s >= :startDateOfMonth) AND (%s <= :endDateOfMonth)) ", targetDate, targetDate));
//                break;
//            case LATE_ACTION:
//                response.append(" AND C.CA_FLW_ACTION_DUE >= :startDateOfMonth ");
//                response.append(" AND C.CA_FLW_ACTION_DUE <= :endDateOfMonth ");
//                break;
//            case LATE_ACTION_IN_TASK:
//                response.append("AND C.CASN IN\n ");
//                response.append("  (SELECT TP.CASN\n ");
//                response.append("  FROM CA_TASK_PLAN TP\n ");
//                response.append("  WHERE (TP.DATE_ACTION_DUE >= :startDateOfMonth)\n ");
//                response.append("  AND (TP.DATE_ACTION_DUE <= :endDateOfMonth)\n ");
//                response.append("  AND (TP.BUSINESS_UNIT = C.BUSINESS_UNIT)\n ");
//                response.append("  )");
//                break;
//            default:
//                break;
//        }
       
        if("T".equals(useCauseCode)) {
            response.append(" AND C.CASN IN ");
            response.append("  (SELECT A.CASN ");
            response.append("   FROM CALINE_CA_CO A, G_CAUSE_CODES G ");
            response.append("   WHERE (A.CAUSE_CODE = G.CAUSE_CODE) ");
            /** @TODO : Need to verify this :BU_MBU_LIST */
            response.append("     AND (G.BUSINESS_UNIT = C.BUSINESS_UNIT or G.BUSINESS_UNIT in (:BU_MBU_LIST)) ");   // IN (C.BUSINESS_UNIT, :MBU)) 
            response.append("     AND (A.BUSINESS_UNIT = C.BUSINESS_UNIT) and (G.CHARGE_V = 'T')) ");
        }
        
        return response;
    }
    
    public List<SpSupplierSearch> getCaSuppliersForRating(SupplierPerformanceRequestDTO request, 
            EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            Date startDateOfMonth, Date endDateOfMonth, List<String> businessUnitMBUList, EnumTypes.CA_PENALTY_TYPES penaltyType,
            SrSetup srSetup) {
        
        StringBuilder sql = new StringBuilder(2048);
        StringBuilder sqlCommon = new StringBuilder(2048);
        StringBuilder sqlChildSupplier = new StringBuilder(2048);
        
        
        Boolean bySupplier = (!StringHelper.isNullorEmpty(request.getSupplier()) && !request.getSupplier().contentEquals("%"));
        String theOtherFields = "";
        switch (calcType) { //NOPMD
            case SUPPLIER:
                theOtherFields = ", null as partNumber, null as commodity";
                break;
            case PART_NUMBER:
                theOtherFields = ", C.CA_PN as partNumber, null as commodity";
                break;
            case COMMODITY:
                theOtherFields = ", null as partNumber, C.CA_COMMODITY as commodity";
                break;
        }
        //vendor is by default
        sqlChildSupplier.append(" UNION SELECT DISTINCT V.PARENT_V_NUMBER as supplier, "); //
        sql.append("SELECT DISTINCT C.CA_SUPPLIER as supplier, ");
        if (StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sqlCommon.append(String.format("null as distributionGroup %s FROM CORRECT C, CA_TYPE_HIST T, G_VENDOR V WHERE (1=1) ", theOtherFields));
        }
        else {
            sqlCommon.append(String.format("R.LETTER_GROUP as distributionGroup %s FROM CORRECT C, CA_TYPE_HIST T, G_VENDOR V, G_VENDOR_REPORT_SETUP R ", theOtherFields));
            sqlCommon.append(" WHERE (V.V_NUMBER = R.SUPPLIER) AND (V.BUSINESS_UNIT = R.BUSINESS_UNIT) AND (R.R_STATUS = 'A') ");
        }
        sqlCommon.append(" AND (C.CA_SUPPLIER = V.V_NUMBER) ");
        sqlCommon.append(" AND (V.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.V_STATUS <> 'D') ");     //Only (A)pproved and (U)napproved suppliers; no (D)isapproved
        sqlCommon.append(" AND (C.BUSINESS_UNIT = :BU) ");

        switch (calcType) {//NOPMD
            //vendor is by default, no need to used here...
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
                    sqlCommon.append(" AND (C.CA_PN = :PART_NUMBER) ");
                }
                else {
                    sqlCommon.append(" AND (C.CA_PN IS NOT NULL) ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryPartNumber()) && (request.getSrCategoryPartNumber().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_PN) ");
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(request.getCommodityCode())) {
                    sqlCommon.append(" AND (C.CA_COMMODITY = :COMM_REF_NUM) ");
                }
                else {
                    sqlCommon.append(" AND (C.CA_COMMODITY IS NOT NULL) ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryCommodity()) && (request.getSrCategoryCommodity().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_CC) ");
                }
                break;
        }

        sqlCommon.append(getSetupSql(penaltyType, !isNull(srSetup) ? srSetup.getCaStatusRate() : "", !isNull(srSetup) ? srSetup.getUseCaCcaCode(): ""));
        sqlCommon.append(" AND V.PARENT_V_NUMBER is not NULL "); 
        sql.append(sqlCommon); 
        
        sqlChildSupplier.append(sqlCommon);
        
        sql.append(" AND (V.BUSINESS_UNIT IN (:BU_MBU_LIST)) ");

        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append(" AND (R.LETTER_GROUP = :LETTER_GROUP) ");
        }

        if (bySupplier) {
            sql.append(" AND (C.CA_SUPPLIER = :SUPPLIER) ");
        }
        else {  /* else No filter for suppliers */
            sql.append(" AND (C.CA_SUPPLIER IS NOT NULL) ");
        }

        sqlChildSupplier.append(" AND (C.CA_SUPPLIER in (select V_NUMBER from G_VENDOR CV where ");
        if (bySupplier) {
            sqlChildSupplier.append(" (CV.PARENT_V_NUMBER = :SUPPLIER) ");
        }
        else {  /* else No filter for suppliers */
            sqlChildSupplier.append(" (CV.PARENT_V_NUMBER IS NOT NULL) ");
        }
        sqlChildSupplier.append(" AND (CV.BUSINESS_UNIT = C.BUSINESS_UNIT))) ");
        
        sql.append(sqlChildSupplier);
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        //query.setParameter("targetDate", targetDate);
        query.setParameterList("BU_MBU_LIST", businessUnitMBUList);
        query.setParameter("BU", request.getBusinessUnit());
        query.setParameter("startDateOfMonth", startDateOfMonth);
        query.setParameter("endDateOfMonth", endDateOfMonth);

        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            query.setParameter("LETTER_GROUP", request.getPrintGroup());
        }

        switch (calcType) {//NOPMD
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
                    query.setParameter("PART_NUMBER", request.getPartNumber());
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryPartNumber()) && (request.getSrCategoryPartNumber().equals("<ALL>"))) {
                    query.setParameter("SR_CATEGORY_PN", request.getSrCategoryPartNumber());
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(request.getCommodityCode())) {
                    query.setParameter("COMM_REF_NUM", request.getCommodityCode());
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryCommodity()) && (request.getSrCategoryCommodity().equals("<ALL>"))) {
                    query.setParameter("SR_CATEGORY_CC", request.getSrCategoryCommodity());
                }
                break;
        }

        if (bySupplier) {
            query.setParameter("SUPPLIER", request.getSupplier());
        }
        
        List<Object[]> qryResponseList = query.list();
        List<SpSupplierSearch> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            response.add(new SpSupplierSearch(qryResponse, calcType));
        }
        return response;
        
    }

    public List<SupplierCaTransaction> getSupplierCaRecords(SpSupplierSearch spSupplierSearch, SrSetup srSetup,
            Date startDateOfMonth, Date endDateOfMonth, List<String> childBusinessUnitList, List<String> businessUnitMBUList, EnumTypes.CA_PENALTY_TYPES penaltyType) {    
        
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("SELECT C.BUSINESS_UNIT, ");
        sql.append("  C.CASN,");
        sql.append("  C.CANUMBER,");
        sql.append("  C.CA_SUPPLIER,");
        sql.append("  C.SITE_CODE,");
        sql.append("  C.CA_PN,");
        sql.append("  C.CA_PO,");
        sql.append("  C.CA_LN,");
        sql.append("  C.PROCESS_DATE_CCA,");
        sql.append("  C.DATE_RESPONSE_RECEIVED,");
        sql.append("  C.CA_EXTENSION,");
        sql.append("  C.CA_DATE_REQ,");
        sql.append("  C.CA_FLW_DATE,");
        sql.append("  C.CA_FLW_ACTION_DUE,");
        sql.append("  C.CA_SUMMARY,");
        sql.append("  T.USE_DATE_RESPONSE_RECEIVED, ");
        sql.append("  C.PROCESS_DATE_DIS, ");
         sql.append("  C.CA_STATUS ");
        sql.append("FROM CORRECT C, CA_TYPE_HIST T ");
        sql.append("WHERE (C.CA_SUPPLIER IN (SELECT V_NUMBER FROM G_VENDOR ");
        sql.append("        WHERE (V_NUMBER = :SUPPLIER OR PARENT_V_NUMBER = :SUPPLIER) ");
        sql.append("          AND (G_VENDOR.BUSINESS_UNIT in (:BU_MBU_LIST) or G_VENDOR.BUSINESS_UNIT IN (:CHILD_BU_LIST)))) ");
        
        sql.append(getSetupSql(penaltyType, srSetup.getCaStatusRate(), srSetup.getUseCaCcaCode()));
        
        //To support Multiple Master BU, we MUST limit results to either the current
        //  LBU when ran from there, or if in the MBU we must find records in itself 
        //  or all child BUs.
        sql.append("  AND (C.BUSINESS_UNIT IN (:CHILD_BU_LIST)) ");

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            sql.append("  AND (C.CA_PN = :PART_NUMBER) ");
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            sql.append("  AND (C.CA_COMMODITY = :COMM_REF_NUM) ");
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameterList("CHILD_BU_LIST", childBusinessUnitList);
        query.setParameterList("BU_MBU_LIST", businessUnitMBUList);
        query.setParameter("startDateOfMonth", startDateOfMonth);
        query.setParameter("endDateOfMonth", endDateOfMonth);
        query.setParameter("SUPPLIER", spSupplierSearch.getSupplier());

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            query.setParameter("PART_NUMBER", spSupplierSearch.getPartNumber());
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            query.setParameter("COMM_REF_NUM", spSupplierSearch.getCommodity());
        }
        
        List<Object[]> qryResponse = query.list();

        List<SupplierCaTransaction> resultList = new ArrayList<>();
        
         for(Object[] item: qryResponse){
            SupplierCaTransaction dto = new SupplierCaTransaction(item);
            resultList.add(dto);
        }
        return resultList;
    }
    
    public List<CalineCaCo> getCALineCaCoWithAssociatedTaskPlan(long casn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(CalineCaCo.class);
        cr.add(Restrictions.eq("casn", casn));
        cr.add(Restrictions.eq("detailTaskPlanReq", "T"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<CalineCaCo> result = cr.list();
        return result;
    }
    
    public List<CaTaskPlan> getTaskPlans(List<CalineCaCo> calineCaCo) {
        List<CaTaskPlan> result = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        for (CalineCaCo caLine : calineCaCo) {
            Criteria cr = session.createCriteria(CaTaskPlan.class);
            cr.add(Restrictions.eq("casn", caLine.getCasn()));
            cr.add(Restrictions.eq("caLetter", caLine.getCaLetter()));
            cr.add(Restrictions.eq("businessUnit", caLine.getBusinessUnit()));
            result.addAll(cr.list());
        }
        return result;

    }

}
