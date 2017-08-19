/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRIDeliveryResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */

@Repository(value = "SupplierPerformanceReceivingDAO")
@Transactional
public class SupplierPerformanceReceivingDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    public List<SpSupplierSearch> getReceivingSuppliersForRating(SupplierPerformanceRequestDTO request, 
            EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            Date startDateOfMonth, Date endDateOfMonth, List<String> businessUnitList) {
        /** @TODO Select only the relevant fields for each CalcType
         * Need to support for rating PN and CommCode
	 * IncludeChildSupplier - UNION SELECT DISTINCT */
        
        StringBuilder sql = new StringBuilder(2048);
        StringBuilder sqlCommon = new StringBuilder(2048);
        StringBuilder sqlChildSupplier = new StringBuilder(2048);
        
        Boolean bySupplier = (!StringHelper.isNullorEmpty(request.getSupplier()) && !request.getSupplier().contains("%"));
        String theOtherFields = "";
        switch (calcType) {
            case SUPPLIER:
                theOtherFields = ", null as partNumber, null as commodity";
                break;
            case PART_NUMBER:
                theOtherFields = ", R.PART_NUMBER as partNumber, null as commodity";
                break;
            case COMMODITY:
                theOtherFields = ", null as partNumber, R.COMM_REF_NUM as commodity";
                break;
        }
        //vendor is by default
        sqlChildSupplier.append(" UNION SELECT DISTINCT V.PARENT_V_NUMBER as supplier, ");
        sql.append("SELECT DISTINCT RI.SUPPLIER as supplier, ");
        if (StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sqlCommon.append(String.format("null as distributionGroup %s FROM RI_RECORD RI, G_VENDOR V WHERE (1=1) ", theOtherFields));
        }
        else {
            sqlCommon.append(String.format("R.LETTER_GROUP as distributionGroup %s FROM RI_RECORD RI, G_VENDOR V, G_VENDOR_REPORT_SETUP R ", theOtherFields));
            sqlCommon.append(" WHERE (V.V_NUMBER = R.SUPPLIER) AND (V.BUSINESS_UNIT = R.BUSINESS_UNIT) AND (R.R_STATUS = 'A') ");
        }
        /** @TODO use MaxDayBack and QUAL_USES_DATE_REC on dates!!! */
        sqlCommon.append(" AND (((RI.DATE_REC >= :startDateOfMonth) AND (RI.DATE_REC < :endDateOfMonth)) ");
        sqlCommon.append("   OR ((RI.DATE_COMPLETED >= :startDateOfMonth) AND (RI.DATE_COMPLETED < :endDateOfMonth))) ");
        sqlCommon.append(" AND (RI.SUPPLIER = V.V_NUMBER) ");
        sqlCommon.append(" AND (RI.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.R_STATUS = 'A') ");
        sqlCommon.append(" AND (V.V_STATUS <> 'D') ");     //Only (A)pproved and (U)napproved suppliers; no (D)isapproved
        sqlCommon.append(" AND (RI.INSP_ORIGIN = 'R') ");  //Only (R)eceiving inpections; no (S)ource or (I)nternal
        sqlCommon.append(" AND (RI.BUSINESS_UNIT = :BU) ");

        switch (calcType) {
            //vendor is by default, no need to used here...
            case PART_NUMBER:
                if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
                    sqlCommon.append(" AND (RI.PART_NUMBER = :PART_NUMBER) ");
                }
                else {
                    sqlCommon.append(" AND (RI.PART_NUMBER IS NOT NULL) ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryPartNumber()) && (request.getSrCategoryPartNumber().equals("<ALL>"))) {
                    sqlCommon.append(" AND (V.SR_CATEGORY = :SR_CATEGORY_PN) ");
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(request.getCommodityCode())) {
                    sqlCommon.append(" AND (RI.COMM_REF_NUM = :COMM_REF_NUM) ");
                }
                else {
                    sqlCommon.append(" AND (RI.COMM_REF_NUM IS NOT NULL) ");
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryCommodity()) && (request.getSrCategoryCommodity().equals("<ALL>"))) {
                    sqlCommon   .append(" AND (V.SR_CATEGORY = :SR_CATEGORY_CC) ");
                }
                break;
        }
        sql.append(sqlCommon); 
        sqlChildSupplier.append(sqlCommon);
        
        sql.append(" AND (V.BUSINESS_UNIT IN (:BU_LIST)) ");

        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append(" AND (R.LETTER_GROUP = :LETTER_GROUP) ");
        }

        if (bySupplier) {
            sql.append(" AND (RI.SUPPLIER = :SUPPLIER) ");
        } //else No filter for suppliers

        sqlChildSupplier.append(" AND (RI.SUPPLIER in (select V_NUMBER from G_VENDOR where ");
        if (bySupplier) {
            sqlChildSupplier.append(" (PARENT_V_NUMBER = :SUPPLIER) AND ");
        }  //else No filter for suppliers
        sqlChildSupplier.append(" (V.BUSINESS_UNIT = RI.BUSINESS_UNIT))) ");
        
        sql.append(sqlChildSupplier);
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameterList("BU_LIST", businessUnitList);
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
                    query.setParameter("PART_NUMBER", request.getSrCategoryPartNumber());
                }
                break;
            case COMMODITY:
                if (!StringHelper.isNullorEmpty(request.getCommodityCode())) {
                    query.setParameter("SR_CATEGORY_PN", request.getCommodityCode());
                }
                if (!StringHelper.isNullorEmpty(request.getSrCategoryCommodity()) && (request.getSrCategoryCommodity().equals("<ALL>"))) {
                    query.setParameter("SR_CATEGORY_CC", request.getSrCategoryCommodity());
                }
                break;
        }

        if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
            query.setParameter("PART_NUMBER", request.getPartNumber());
        }

        if (!StringHelper.isNullorEmpty(request.getCommodityCode())) {
            query.setParameter("COMM_REF_NUM", request.getCommodityCode());
        }
    
        if (bySupplier) {
            query.setParameter("SUPPLIER", request.getSupplier());
        }
        
        List<Object[]> qryResponseList = query.list();
        List<SpSupplierSearch> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            SpSupplierSearch supplierMap = new SpSupplierSearch();
            supplierMap.setSupplier((String)qryResponse[0]);
            if (!isNull(qryResponse[1])) {
                supplierMap.setDistributionGroup((String)qryResponse[1]);
            }
            if (!isNull(qryResponse[2])) {
                supplierMap.setPartNumber((String)qryResponse[2]);
            }
            if (!isNull(qryResponse[3])) {
                supplierMap.setCommodity((String)qryResponse[3]);
            }
            response.add(supplierMap);
        }
        return response;
        
    }

    public List<SupplierRIDeliveryResponseDTO> getSupplierRIDeliveryRecords(SupplierPerformanceRequestDTO request, SrSetup srSetup,
            Date startDateOfMonth, Date endDateOfMonth, List<String> businessUnitList, GBusinessUnit gBusinessUnit) {    
        
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT R.BUSINESS_UNIT, ");
        sql.append("  R.RECEIVER_NUM,");
        sql.append("  S.SR_RECEIVER_ID,");
        sql.append("  R.SUPPLIER,");
        sql.append("  R.SITE_CODE,");
        sql.append("  R.PART_NUMBER,");
        sql.append("  R.PO_NUMBER,");
        sql.append("  R.LINE_NUMBER,");
        sql.append("  R.DATE_REC,");
        sql.append("  R.DUE_DATE,");
        sql.append("  R.DATE_COMPLETED,");
        sql.append("  S.SCHEDULE_DATE,");
        sql.append("  S.DATE_ORG_PROMISED,");
        sql.append("  R.QTY_ACCEPTED,");
        sql.append("  R.QTY_REJECTED,");
        sql.append("  R.LOT_QTY,");
        sql.append("  S.LOT_QTY as SR_LOT_QTY ");
        sql.append("FROM RI_RECORD R, SR_RECEIVER S, RI_PO_LINE_ITEM P ");
        sql.append("WHERE (S.RECEIVER_NUM = R.RECEIVER_NUM) ");
        sql.append("  AND (S.BUSINESS_UNIT = R.BUSINESS_UNIT) ");
        sql.append("  AND (R.R_STATUS = 'A') ");
        sql.append("  AND (S.R_STATUS = 'A') ");
        sql.append("  AND (R.INSP_ORIGIN = 'R') ");  //Only (R)eceiving inpections; no (S)ource or (I)nternal
        sql.append("  AND (R.REINSPECT = 'F') ");
        sql.append("  AND (R.DATE_REC >= :startDateOfMonth) AND (R.DATE_REC < :endDateOfMonth) ");
        sql.append("  AND (P.PO_NUMBER = R.PO_NUMBER) and (P.PO_LINE = R.LINE_NUMBER) and (P.BUSINESS_UNIT = R.BUSINESS_UNIT) ");

        //To support Multiple Master BU, we MUST limit results to either the current
        //  LBU when ran from there, or if in the MBU we must find records in itself 
        //  or all child BUs.
        sql.append(" AND (R.BUSINESS_UNIT IN (:BU_LIST)) ");

        if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
            sql.append(" AND (R.PART_NUMBER = :PART_NUMBER) ");
        }

        if (!StringHelper.isNullorEmpty(request.getCommodityCode())) {
            sql.append(" AND (R.COMM_REF_NUM  = :COMM_REF_NUM) ");
        }
        
        sql.append(" AND (R.SUPPLIER IN (SELECT V_NUMBER FROM G_VENDOR ");
        sql.append("  WHERE (V_NUMBER = :SUPPLIER OR PARENT_V_NUMBER = :SUPPLIER) ");
        sql.append("   AND (G_VENDOR.BUSINESS_UNIT IN (:BU_LIST)))) ");

        if ((request.getIncludeSiteLevelRating()) && (("T").equals(gBusinessUnit.getActivateSupplierBySiteCode())) && !StringHelper.isNullorEmpty(request.getSiteCode())) {
            sql.append(" AND (R.SITE_CODE = :SITE_CODE) ");
        }
        
        if (!StringHelper.isNullorEmpty(srSetup.getPoPurchaseTypes())) {
            sql.append(" AND (P.PURCHASE_TYPE IN (:PURCHASE_TYPES)) ");
        }

        if ("F".equals(srSetup.getNullDateOntime())) {  //ignore receivers with blank dates
            if (srSetup.getUseRecDateMRP().equals("T")) {
                sql.append(" AND (R.DUE_DATE IS NOT NULL) ");
            }
            else if (srSetup.getUseRecDatePromised().equals("T")) {
                sql.append(" AND (S.DATE_ORG_PROMISED IS NOT NULL) ");
            }
            else if (srSetup.getUseRecDateScheduled().equals("T")) {
                sql.append(" AND (S.SCHEDULE_DATE IS NOT NULL) ");
            }
        }

        sql.append("ORDER BY R.RECEIVER_NUM, R.SITE_CODE, R.PART_NUMBER, R.DATE_REC, R.DATE_COMPLETED ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameterList("BU_LIST", businessUnitList);
        query.setParameter("SUPPLIER", request.getSupplier());
        query.setParameter("startDateOfMonth", startDateOfMonth);
        query.setParameter("endDateOfMonth", endDateOfMonth);

        if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
            query.setParameter("PART_NUMBER", request.getPartNumber());
        }

        if (!StringHelper.isNullorEmpty(request.getCommodityCode())) {
            query.setParameter("COMM_REF_NUM", request.getCommodityCode());
        }
        
        if ((request.getIncludeSiteLevelRating()) && (("T").equals(gBusinessUnit.getActivateSupplierBySiteCode())) && !StringHelper.isNullorEmpty(request.getSiteCode())) {
            query.setParameter("SITE_CODE", request.getSiteCode());
        }
        
        if (!StringHelper.isNullorEmpty(srSetup.getPoPurchaseTypes())) {
            List<String> pTypes = Pattern.compile(";")
                                        .splitAsStream(srSetup.getPoPurchaseTypes())
                                        .collect(Collectors.toList());
            query.setParameterList("PURCHASE_TYPES", pTypes);
        }

        List<Object[]> qryResponse = query.list();

        List<SupplierRIDeliveryResponseDTO> resultList = new ArrayList<>();
        
         for(Object item[] : qryResponse){
            SupplierRIDeliveryResponseDTO delivery = new SupplierRIDeliveryResponseDTO();
            delivery.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            delivery.setMessage("RI Delivery");
            delivery.setBusinessUnit((String)item[0]);
            delivery.setReceiverNum((String)item[1]);
            if (!isNull(item[2])) {
                long rid = ((BigDecimal)item[2]).longValue();
                delivery.setSrReceiverId(rid);
            }
            delivery.setSupplier((String)item[3]);
            delivery.setSiteCode((String)item[4]);
            delivery.setPartNumber((String)item[5]);
            delivery.setPoNumber((String)item[6]);
            if (!isNull(item[7])) {
                long ln = ((BigDecimal)item[7]).longValue();
                delivery.setLineNumber(ln);
            }
            delivery.setDateRec((Date)item[8]);
            delivery.setDueDate((Date)item[9]);
            delivery.setDateCompleted((Date)item[10]);
            delivery.setScheduleDate((Date)item[11]);
            delivery.setDateOrgPromised((Date)item[12]);
            delivery.setQtyAccepted(((BigDecimal)item[13]));
            delivery.setQtyRejected(((BigDecimal)item[14]));
            delivery.setLotQty(((BigDecimal)item[15]));
            delivery.setSrLotQty(((BigDecimal)item[16]));
            resultList.add(delivery);
        }
         
        return resultList;
    }
    
    public Boolean isSupplerDormant(String supplier, 
            String businessUnit, 
            String siteCode, 
            Boolean activateBySiteCode, 
            int startYear, 
            int startMonth,
            int endYear, 
            int endMonth, 
            String calcByActiveOrCalendar, 
            EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            String partNumber, 
            String commodity) {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRate.class);
        cr.add(Restrictions.eq("VNumber", supplier));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if (activateBySiteCode) {
            if (StringHelper.isNullorEmpty(siteCode)) {
                cr.add(Restrictions.or(Restrictions.isNull("siteCode"), Restrictions.eq("siteCode", "")));
            } 
            else {
                cr.add(Restrictions.eq("siteCode", siteCode));
            }
        }
        switch (calcType) {
            //vendor is by default, so not used here...
            case PART_NUMBER:
                cr.add(Restrictions.eq("partNumber", partNumber));
                break;
            case COMMODITY:
                cr.add(Restrictions.eq("commRef", commodity));
                break;
        }
        if ("A".equals(calcByActiveOrCalendar)) {
            cr.add(Restrictions.eq("activity", "R"));
        }
        else {
            List<String> activityList = new ArrayList<>();
            activityList.add("N");
            activityList.add("R");
            cr.add(Restrictions.in("activity", activityList));
        }
        long sYear = Long.valueOf(startYear); 
        long sMonth = Long.valueOf(startMonth); 
        long eYear = Long.valueOf(endYear); 
        long eMonth = Long.valueOf(endMonth); 
        //e.g. startYear = 2017, startMonth = 1; endYear = 2015, endMonth = 12
        if (sYear == eYear) {
            //and (R_YR = startYear and R_MNT < startMonth) and (R_YR = endYear and R_MNT >= endMonth) 
            cr.add(Restrictions.eq("RYr", sYear));
            cr.add(Restrictions.le("RMnt", sMonth));
            cr.add(Restrictions.eq("RYr", eYear));
            cr.add(Restrictions.ge("RMnt", eMonth));
        }
        else {  //end year is less than start year.
            //
            //(A and B) or (C and D)
            //criterion = Restriction.or(Restrictions.and(criterionA, criterionB), Restrictions.and(criterionC, criterionD))
            //(A and B) or (C and D) or (e and f)
            //criterion = Restriction.or(Restrictions.and(criterionA, criterionB), Restrictions.and(criterionC, criterionD), Restrictions.and(criterione, criterionf))
            //
            //and (
            ////(R_YR = startYear and R_MNT < startMonth) or (R_YR <= startYear-1 and R_YR > endYear) or (R_YR = endYear and R_MNT >= endMonth) 
            //  (R_YR = 2017 and R_MNT < 1) or (R_YR <= 2016 and R_YR > 2015) or (R_YR = 2015 and R_MNT >= 12) 
            //)             
            cr.add(Restrictions.and(Restrictions.or(Restrictions.and(Restrictions.eq("RYr", sYear), Restrictions.le("RMnt", sMonth)), 
                                        Restrictions.and(Restrictions.le("RYr", sYear-1), Restrictions.gt("RYr", eYear)), 
                                        Restrictions.and(Restrictions.eq("RYr", eYear), Restrictions.ge("RMnt", eMonth)))));
        }
        
        cr.setProjection(Projections.rowCount());
        Long rowCount = (Long) cr.uniqueResult();
        return (rowCount > 0L);
    }
    
}
