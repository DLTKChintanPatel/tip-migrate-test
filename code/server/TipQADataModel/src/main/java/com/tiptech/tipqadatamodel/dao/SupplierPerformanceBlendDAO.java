/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpVendorRateBlend;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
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
@Repository(value = "SupplierPerformanceBlendDAO")
@Transactional
public class SupplierPerformanceBlendDAO {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceBlendDAO.class);
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SpVendorRateBlend> getSupplierRatesForBlendRating(
            EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            String businessUnit, 
            String supplier, 
            String siteCode, /* send "" if not managed by site */
            int startYear, 
            int startMonth,
            int endYear, 
            int endMonth, 
            String calcByActiveOrCalendar, 
            String partNumber, 
            String commodity,
            Boolean bySiteCode) {
        
        StringBuilder sql = new StringBuilder(2048);
        
        String ratingType;
        String targetTable;
        switch (calcType) {
            case PART_NUMBER:
                ratingType = "P";
                targetTable = "SR_VENDOR_RATE_PN";
                break;
            case COMMODITY:
                ratingType = "C";
                targetTable = "SR_VENDOR_RATE_CC";
                break;
            default :   //SUPPLIER
                ratingType = "S";
                targetTable = "SR_VENDOR_RATE";
                break;
        }
        
        Long sYear = Long.valueOf(startYear); 
        Long sMonth = Long.valueOf(startMonth); 
        Long eYear = Long.valueOf(endYear); 
        Long eMonth = Long.valueOf(endMonth); 
        
        sql.append("SELECT VR.BUSINESS_UNIT, ");
        sql.append(" VR.V_NUMBER, ");
        sql.append(" VR.SITE_CODE, ");
        if ("P".equals(ratingType)) {
            sql.append(" VR.PART_NUMBER, ");
        }
        else {
            sql.append(" null as PART_NUMBER, ");
        }
        if ("C".equals(ratingType)) {
            sql.append(" VR.COMM_REF, ");
        }
        else {
            sql.append(" null as COMM_REF, ");
        }
        sql.append(" VR.R_YR, ");
        sql.append(" VR.R_MNT, ");
        sql.append(" VRA.RI_ACTIVITY, ");
        sql.append(" VRA.PO_ACTIVITY, ");
        sql.append(" VRA.NC_ACTIVITY, ");
        sql.append(" VR.QTY_ACC, ");
        sql.append(" VR.QTY_REJ, ");
        sql.append(" VR.QTY_TOTAL, ");
        sql.append(" VR.QTY_PERCENT_ACC, ");
        sql.append(" VR.LOT_ACC, ");
        sql.append(" VR.LOT_REJ, ");
        sql.append(" VR.LOT_PERCENT_ACC, ");
        sql.append(" VR.QTY_EARLY, ");
        sql.append(" VR.QTY_LATE, ");
        sql.append(" VR.LOT_EARLY, ");
        sql.append(" VR.LOT_LATE, ");
        sql.append(" VR.LOT_TOTAL, ");
        sql.append(" VR.PERCENT_EARLY, ");
        sql.append(" VR.PERCENT_LATE, ");
        sql.append(" VR.RI_DELIVERY, ");
        sql.append(" VR.RI_QUALITY, ");
        sql.append(" VR.CA_LATE_ACTION, ");
        sql.append(" VRM.CA_TASK_PLAN_LATE_ACTION, ");
        sql.append(" VR.CA_LATE_RESPONSE, ");
        sql.append(" VR.CA_PENALTY, ");
        sql.append(" VR.CA_TOTAL, ");
        sql.append(" VR.CA_RATE, ");
        sql.append(" VRM.TOTAL_DEFECT_QTY, ");
        sql.append(" VRM.TOTAL_OPPORTUNITY_COUNT, ");
        sql.append(" VRM.TOTAL_RECEIVING_QTY, ");
        sql.append(" VRM.NC_OVERALL_PIECES, ");
        sql.append(" VRM.NC_OVERALL_LOTS, ");
        sql.append(" VRM.NC_OVERALL_FINAL, ");
        sql.append(" VRM.PO_QTY_ORDERED, ");
        sql.append(" VRM.PO_QTY_RECEIVED, ");
        sql.append(" VRM.PO_QTY_EARLY, ");
        sql.append(" VRM.PO_QTY_LATE, ");
        sql.append(" VRM.QMI_OVERALL ");
//        sql.append(" (SELECT sum(VRQ.QIC_SCORE) ");
//        sql.append("  FROM SR_VENDOR_RATE_QIC VRQ ");
//        sql.append("  WHERE (VRQ.BUSINESS_UNIT = VR.BUSINESS_UNIT) ");
//        sql.append("    AND (VRQ.SUPPLIER_NUMBER = VR.V_NUMBER) ");
//
//        /** @TODO Add SITE_CODE filter once it's added in SR_VENDOR_RATE_QIC by mwi */
//        //sql.append("    AND (VRQ.SITE_CODE = VR.SITE_CODE) ");
//
//        sql.append("    AND (VRQ.R_YR = VR.R_YR) ");
//        sql.append("    AND (VRQ.R_MNT = VR.R_MNT)) as QIC_SCORE ");
        sql.append(String.format("FROM %s VR, SR_VENDOR_RATE_ACTIVITY VRA, SR_VENDOR_RATE_QM VRM ", targetTable));
        sql.append("WHERE (VRA.BUSINESS_UNIT = VR.BUSINESS_UNIT) AND (VRA.V_NUMBER = VR.V_NUMBER) ");
        sql.append("       AND (VRA.R_YR = VR.R_YR) AND (VRA.R_MNT = VR.R_MNT) AND (VRA.RATING_TYPE = :RATING_TYPE) ");
        if (bySiteCode) {
            sql.append("   AND (VRA.SITE_CODE = VR.SITE_CODE) ");
        }
        else {
            sql.append("   AND (VRA.SITE_CODE = '' OR VRA.SITE_CODE is null) ");
        }
        sql.append("  AND (VRM.BUSINESS_UNIT = VR.BUSINESS_UNIT) AND (VRM.V_NUMBER = VR.V_NUMBER) ");
        sql.append("       AND (VRM.R_YR = VR.R_YR) AND (VRM.R_MNT = VR.R_MNT) AND (VRM.RATING_TYPE = :RATING_TYPE) ");
        if (bySiteCode) {
            sql.append("   AND (VRM.SITE_CODE = VR.SITE_CODE) ");
        }
        else {
            sql.append("   AND (VRM.SITE_CODE = '' OR VRM.SITE_CODE is null) ");
        }
        sql.append("  AND (VR.BUSINESS_UNIT = :BUSINESS_UNIT) ");
        sql.append("  AND (VR.V_NUMBER = :SUPPLIER) ");

        if (bySiteCode) {
            sql.append("  AND (VR.SITE_CODE = :SITE_CODE) ");
        }
        else {
            sql.append("  AND ((VR.SITE_CODE = '') OR (VR.SITE_CODE is NULL)) ");
        }
        
        switch (calcType) {
            /* vendor is by default, so not used here */
            case PART_NUMBER:
                sql.append("  AND (VR.PART_NUMBER = :PART_NUMBER) ");
                break;
            case COMMODITY:
                sql.append("  AND (VR.COMM_REF = :COMMODITY) ");
                break;
        }
        
        if (sYear.equals(eYear)) {
            sql.append("  AND (((VR.R_YR = :START_YEAR) AND (VR.R_MNT <= :START_MONTH)) AND ((VR.R_YR = :END_YEAR) AND (VR.R_MNT >= :END_MONTH))) ");
        }
        else {
            sql.append("  AND (((VR.R_YR = :START_YEAR) AND (VR.R_MNT < :START_MONTH)) ");
            sql.append("       OR ((VR.R_YR <= :START_YEAR_MIN_1) AND (VR.R_YR > :END_YEAR)) ");
            sql.append("       OR ((VR.R_YR = :END_YEAR) AND (VR.R_MNT >= :END_MONTH))) ");
        }
         sql.append("ORDER BY VR.R_YR DESC, VR.R_MNT DESC");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("SUPPLIER", supplier);
        if (bySiteCode && !StringHelper.isNullorEmpty(siteCode)) {
            query.setParameter("SITE_CODE", siteCode);
        }
        query.setParameter("RATING_TYPE", ratingType);

        switch (calcType) {
            /* vendor is by default, so not used here */
            case PART_NUMBER:
                query.setParameter("PART_NUMBER", partNumber);
                break;
            case COMMODITY:
                query.setParameter("COMMODITY", commodity);
                break;
        }
        
        query.setParameter("START_YEAR", sYear);
        query.setParameter("START_MONTH", sMonth);
        query.setParameter("END_YEAR", eYear);
        query.setParameter("END_MONTH", eMonth);
        if (!sYear.equals(eYear)) {
            query.setParameter("START_YEAR_MIN_1", sYear-1);
        }

        //List<SrVendorRateBlend> qryResponseList = query.list();

        List<Object[]> qryResponseList = query.list();
        List<SpVendorRateBlend> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            response.add(new SpVendorRateBlend(calcType, qryResponse)); 
        }
        return response;
    }
    
    
}
