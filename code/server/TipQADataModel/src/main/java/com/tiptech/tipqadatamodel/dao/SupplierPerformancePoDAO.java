/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SupplierPORecord;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "SupplierPerformancePoDAO")
@Transactional
public class SupplierPerformancePoDAO {

    final static Logger logger = LogManager.getLogger(SupplierPerformancePoDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    public List<SpSupplierSearch> getPoSuppliersForRating(SupplierPerformanceRequestDTO request, 
            EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            Date startDateOfMonth, Date endDateOfMonth, List<String> businessUnitMBUList) {
        
        StringBuilder sql = new StringBuilder(2048);
        StringBuilder sqlCommon = new StringBuilder(2048);
        StringBuilder sqlChildSupplier = new StringBuilder(2048);
        
        Boolean bySupplier = (!StringHelper.isNullorEmpty(request.getSupplier()) && !request.getSupplier().contentEquals("%"));
        Boolean calcByCommodity = false;
        String theOtherFields = "";
        String joinIMForCommodity = "";
        switch (calcType) {
            case SUPPLIER:
                theOtherFields = ", null as partNumber, null as commodity";
                break;
            case PART_NUMBER:
                theOtherFields = ", P.PART_NUMBER as partNumber, null as commodity";
                break;
            case COMMODITY:
                theOtherFields = ", null as partNumber, G.COMM_REF_NUM as commodity";
                calcByCommodity = true;
                joinIMForCommodity = "AND (P.BUSINESS_UNIT = G.BUSINESS_UNIT) AND (P.PART_NUMBER = G.PART_NUMBER) AND (P.PART_REVISION = G.PART_REVISION) "; 
                break;
        }
        //vendor is by default
        sqlChildSupplier.append(" UNION SELECT DISTINCT V.PARENT_V_NUMBER as supplier, ");
        sql.append("SELECT DISTINCT P.SUPPLIER as supplier, ");
        if (StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sqlCommon.append(String.format("null as distributionGroup %s FROM RI_PO_LINE_ITEM P, G_VENDOR V ", theOtherFields));
            if (calcByCommodity) {
                sqlCommon.append(", G_ITEM_MASTER G ");
            }
            sqlCommon.append("WHERE (1=1) ");
            if (calcByCommodity) {
                sqlCommon.append(joinIMForCommodity);
            }
        }
        else {
            sqlCommon.append(String.format("R.LETTER_GROUP as distributionGroup %s FROM RI_PO_LINE_ITEM P, G_VENDOR V, G_VENDOR_REPORT_SETUP R ", theOtherFields));
            if (calcByCommodity) {
                sqlCommon.append(", G_ITEM_MASTER G ");
            }
            sqlCommon.append(" WHERE (V.V_NUMBER = R.SUPPLIER) AND (V.BUSINESS_UNIT = R.BUSINESS_UNIT) AND (R.R_STATUS = 'A') ");
            if (calcByCommodity) {
                sqlCommon.append(joinIMForCommodity);
            }
        }
        
        /** @TODO use MaxDayBack and QUAL_USES_DATE_REC on dates!!! */
        sqlCommon.append(" AND ((P.PROCESS_DATE >= :startDateOfMonth) AND (P.PROCESS_DATE <= :endDateOfMonth)) ");
        sqlCommon.append(" AND (P.SUPPLIER = V.V_NUMBER) ");
        sqlCommon.append(" AND (P.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.V_STATUS <> 'D') ");     //Only (A)pproved and (U)napproved suppliers; no (D)isapproved
        sqlCommon.append(" AND (P.BUSINESS_UNIT = :BU) ");

        switch (calcType) {
            /* vendor is by default, no need to used here... */
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
                    sqlCommon.append(" AND (P.PART_NUMBER = :PART_NUMBER) ");
                }
                else {
                    sqlCommon.append(" AND (P.PART_NUMBER IS NOT NULL) ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryPartNumber()) && (request.getSrCategoryPartNumber().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_PN) ");
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(request.getCommodityCode())) {
                    sqlCommon.append(" AND (G.COMM_REF_NUM = :COMM_REF_NUM) ");
                }
                else {
                    sqlCommon.append(" AND (G.COMM_REF_NUM IS NOT NULL) ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryCommodity()) && (request.getSrCategoryCommodity().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_CC) ");
                }
                break;
        }
                
        sqlCommon.append(" AND V.PARENT_V_NUMBER is not NULL "); 
        sql.append(sqlCommon); 
        sqlChildSupplier.append(sqlCommon);
        
        sql.append(" AND (V.BUSINESS_UNIT IN (:BU_LIST)) ");

        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append(" AND (R.LETTER_GROUP = :LETTER_GROUP) ");
        }

        if (bySupplier) {
            sql.append(" AND (P.SUPPLIER = :SUPPLIER) ");
        }  /* else No filter for suppliers */
        else {
            sql.append("AND (P.SUPPLIER IS NOT NULL) ");
        }

        sqlChildSupplier.append(" AND (P.SUPPLIER in (select V_NUMBER from G_VENDOR CV where ");
        if (bySupplier) {
            sqlChildSupplier.append(" (CV.PARENT_V_NUMBER = :SUPPLIER) ");
        }
        else {  /* else No filter for suppliers */
            sqlChildSupplier.append(" (CV.PARENT_V_NUMBER IS NOT NULL) ");
        }
        sqlChildSupplier.append(" AND (CV.BUSINESS_UNIT = P.BUSINESS_UNIT))) ");
        
        sql.append(sqlChildSupplier);
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameterList("BU_LIST", businessUnitMBUList);
        query.setParameter("BU", request.getBusinessUnit());
        query.setParameter("startDateOfMonth", startDateOfMonth);
        query.setParameter("endDateOfMonth", endDateOfMonth);

        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            query.setParameter("LETTER_GROUP", request.getPrintGroup());
        }

        switch (calcType) {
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

    public List<SupplierPORecord> getSupplierPORecords(SpSupplierSearch spSupplierSearch, 
            SrSetup srSetup, Date startDateOfMonth, Date endDateOfMonth, List<String> childBusinessUnitList, 
            List<String> businessUnitMBUList, String whichDueDate, Boolean isPriorOutstanding) {    
        
        StringBuilder sql = new StringBuilder(2048);
        
        String dueDateField;
        switch (whichDueDate) {
            case "M":
                dueDateField = "H.DATE_MRP_NEEDED";
                break;
            case "P":
                dueDateField = "H.DATE_ORG_PROMISED";
                break;
            default:
                dueDateField = "H.SCHEDULE_DATE";
                break;
        }

        sql.append("SELECT P.BUSINESS_UNIT, ");
        sql.append("  R.RECEIVER_NUM,");
        sql.append("  S.SR_RECEIVER_ID,");
        sql.append("  P.SUPPLIER,");
        sql.append("  P.SITE_CODE,");
        sql.append("  P.PART_NUMBER,");
        sql.append("  P.PO_NUMBER,");
        sql.append("  R.LINE_NUMBER,");
        sql.append("  R.DATE_REC,");
        sql.append("  R.DUE_DATE,");
        sql.append("  R.DATE_COMPLETED,");
        sql.append("  H.SCHEDULE_DATE,");
        sql.append("  H.DATE_ORG_PROMISED,");
        sql.append("  R.QTY_ACCEPTED,");
        sql.append("  R.QTY_REJECTED,");
        sql.append("  R.LOT_QTY,");
        sql.append("  S.LOT_QTY as SR_LOT_QTY,");

        sql.append("  P.PO_LINE_STATUS,");
        sql.append("  P.RELEASE_NUM,");
        sql.append("  H.SHIPMENT_NUM,");
        sql.append("  H.SHIPMENT_QTY,");
        sql.append("  H.DATE_MRP_NEEDED,");
        sql.append("  P.PROCESS_DATE, ");
        sql.append("  :PO_PERIOD as PO_PERIOD ");
        sql.append("FROM RI_PO_LINE_ITEM P, RI_PO_LINE_SHIPMENT H, RI_RECORD R, SR_RECEIVER S ");
        sql.append("WHERE (H.PO_NUMBER = P.PO_NUMBER) AND (H.RELEASE_NUM = P.RELEASE_NUM) AND (H.PO_LINE = P.PO_LINE) and (H.BUSINESS_UNIT = P.BUSINESS_UNIT) ");
        sql.append("  AND (P.PO_NUMBER = R.PO_NUMBER) AND (P.RELEASE_NUM = R.RELEASE_NUM) AND (P.PO_LINE = R.LINE_NUMBER) AND (P.BUSINESS_UNIT = R.BUSINESS_UNIT) ");
        sql.append("  AND (S.RECEIVER_NUM = R.RECEIVER_NUM) AND (S.SHIPMENT_NUM = H.SHIPMENT_NUM) ");
        sql.append("  AND (S.BUSINESS_UNIT = R.BUSINESS_UNIT) ");
        sql.append("  AND (R.R_STATUS = 'A') ");
        sql.append("  AND (S.R_STATUS = 'A') ");
        sql.append("  AND (R.INSP_ORIGIN = 'R') ");  /*Only (R)eceiving inpections; no (S)ource or (I)nternal */
        sql.append("  AND (R.REINSPECT = 'F') ");
        sql.append("  AND (H.SHIPMENT_QTY > 0) ");
        
        if (isPriorOutstanding) {
            sql.append("  AND (P.PO_LINE_STATUS = 'O') ");
            sql.append("  AND (H.SHIPMENT_QTY > S.LOT_QTY) ");
            sql.append(String.format("  AND (%s < :startDateOfMonth) ", dueDateField));
        }
        else {
            sql.append(String.format("  AND (%s >= :startDateOfMonth) AND (%s <= :endDateOfMonth) ", dueDateField, dueDateField));
        }
        /* To support Multiple Master BU, we MUST limit results to either the current
            LBU when ran from there, or if in the MBU we must find records in itself 
            or all child BUs. */
        sql.append(" AND (P.BUSINESS_UNIT IN (:CHILD_BU_LIST)) ");

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            sql.append(" AND (R.PART_NUMBER = :PART_NUMBER) ");
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            sql.append(" AND (R.COMM_REF_NUM  = :COMM_REF_NUM) ");
        }
        
        sql.append(" AND (R.SUPPLIER IN (SELECT V_NUMBER FROM G_VENDOR ");
        sql.append("  WHERE (V_NUMBER = :SUPPLIER OR PARENT_V_NUMBER = :SUPPLIER) ");
        sql.append("   AND (G_VENDOR.BUSINESS_UNIT IN (:BU_MBU_LIST)))) ");

        //Replaced Purchase Types w/ Exclude Part Buyers
        if (!StringHelper.isNullorEmpty(srSetup.getExcludeReceiversWithBuyer())) {
            sql.append(" AND (R.PART_BUYER <> :PART_BUYER OR R.PART_BUYER IS NULL) ");
        }
        //if (!StringHelper.isNullorEmpty(srSetup.getPoPurchaseTypes())) {
        //    sql.append(" AND (P.PURCHASE_TYPE IN (:PURCHASE_TYPES)) ");
        //}

        if ("F".equals(srSetup.getNullDateOntime())) {  //ignore receivers with blank dates
            sql.append(String.format(" AND (%s IS NOT NULL) ", dueDateField));
        }

        sql.append("ORDER BY P.PO_NUMBER, H.RELEASE_NUM, H.PO_LINE, H.SHIPMENT_NUM, R.DATE_REC");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameterList("CHILD_BU_LIST", childBusinessUnitList);
        query.setParameterList("BU_MBU_LIST", businessUnitMBUList);
        query.setParameter("SUPPLIER", spSupplierSearch.getSupplier());
        query.setParameter("startDateOfMonth", startDateOfMonth);
        
        if (!isPriorOutstanding) {
            query.setParameter("endDateOfMonth", endDateOfMonth);
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            query.setParameter("PART_NUMBER", spSupplierSearch.getPartNumber());
        }

        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType()) 
                && !StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            query.setParameter("COMM_REF_NUM", spSupplierSearch.getCommodity());
        }
        
        if (!StringHelper.isNullorEmpty(srSetup.getExcludeReceiversWithBuyer())) {
            query.setParameter("PART_BUYER", srSetup.getExcludeReceiversWithBuyer());
        }
        //if (!StringHelper.isNullorEmpty(srSetup.getPoPurchaseTypes())) {
        //    List<String> pTypes = Pattern.compile(";")
        //                                .splitAsStream(srSetup.getPoPurchaseTypes())
        //                                .collect(Collectors.toList());
        //    query.setParameterList("PURCHASE_TYPES", pTypes);
        //}
        query.setParameter("PO_PERIOD", isPriorOutstanding ? "P" : "C");

        List<Object[]> qryResponse = query.list();

        List<SupplierPORecord> resultList = new ArrayList<>();
        
         for(Object[] item: qryResponse){
            SupplierPORecord dto = new SupplierPORecord(item);
            resultList.add(dto);
        }
        return resultList;
    }
    
    
}

