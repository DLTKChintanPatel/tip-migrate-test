// LINT_TAG 53B0E3324A7961CF77F82FDBF0D800C7312FEC0D9FA95161E2D5220BBDE42FFF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.RatingFilterDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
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
    
    public List<SupplierRating> getSupplierRatesForBlendRating(
            EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            String businessUnit, 
            String supplier, 
            String siteCode, /* send "" if not managed by site */
            int startYear, 
            int startMonth,
            int endYear, 
            int endMonth, 
            String partNumber, 
            String commodity,
            Boolean bySiteCode,
            RatingFilterDTO filterCriteria) {
        
        StringBuilder sql = new StringBuilder(2048);
        
        String targetTable;
        String targetPkField;
        String ratingType;
        switch (calcType) {
            case PART_NUMBER:
                targetTable = "SR_VENDOR_RATE_PN";
                targetPkField = "SR_VENDOR_RATE_PN_PK";
                ratingType = "'P'";
                break;
            case COMMODITY:
                targetTable = "SR_VENDOR_RATE_CC";
                targetPkField = "SR_VENDOR_RATE_CC_PK";
                ratingType = "'C'";
                break;
            default :   //SUPPLIER
                targetTable = "SR_VENDOR_RATE";
                targetPkField = "SR_VENDOR_RATE_PK";
                ratingType = "'S'";
                break;
        }
        
        Long sYear = Long.valueOf(startYear); 
        Long sMonth = Long.valueOf(startMonth); 
        Long eYear = Long.valueOf(endYear); 
        Long eMonth = Long.valueOf(endMonth); 
        
        sql.append("SELECT VR.BUSINESS_UNIT, ");
        sql.append(" VR.V_NUMBER, ");
        sql.append(" VR.SITE_CODE, ");
        sql.append(" VR.R_MNT, ");
        sql.append(" VR.R_YR, ");

        sql.append(" VR.QTY_ACC, ");
        sql.append(" VR.QTY_REJ, ");
        sql.append(" VR.QTY_PERCENT_ACC, ");
        sql.append(" VR.LOT_ACC, ");
        sql.append(" VR.LOT_REJ, ");
        sql.append(" VR.LOT_PERCENT_ACC, ");
        sql.append(" VR.RI_QUALITY, ");

        sql.append(" VR.QTY_TOTAL, ");
        sql.append(" VR.QTY_EARLY, ");
        sql.append(" VR.QTY_LATE, ");
        sql.append(" VR.LOT_TOTAL, ");
        sql.append(" VR.LOT_EARLY, ");
        sql.append(" VR.LOT_LATE, ");
        sql.append(" VR.PERCENT_EARLY, ");
        sql.append(" VR.PERCENT_LATE, ");
        sql.append(" VR.RI_DELIVERY, ");

        sql.append(" VRM.PO_QTY_ORDERED, ");
        sql.append(" VRM.PO_QTY_RECEIVED, ");
        sql.append(" VRM.PO_QTY_OUTSTANDING, ");
        sql.append(" VRM.PO_QTY_EARLY, ");
        sql.append(" VRM.PO_QTY_LATE, ");
        sql.append(" VRM.PO_PERCENT_OUTSTANDING, ");
        sql.append(" VRM.PO_PERCENT_EARLY, ");
        sql.append(" VRM.PO_PERCENT_LATE, ");
        sql.append(" VRM.PO_DELIVERY, ");

        sql.append(" VRM.NC_OVERALL_PIECES, ");
        sql.append(" VRM.NC_OVERALL_LOTS, ");
        sql.append(" VRM.NC_OVERALL, ");
        sql.append(" VRM.NC_OVERALL_FINAL, ");

        sql.append(" VR.CA_LATE_ACTION, ");
        sql.append(" VRM.CA_TASK_PLAN_LATE_ACTION, ");
        sql.append(" VR.CA_LATE_RESPONSE, ");
        sql.append(" VR.CA_TOTAL, ");
        sql.append(" VR.CA_PENALTY, ");
        sql.append(" VR.CA_RATE, ");

        sql.append(" VRM.QMI_OVERALL, ");

        sql.append(" VRM.TOTAL_OPPORTUNITY_COUNT, ");
        sql.append(" VRM.TOTAL_RECEIVING_QTY, ");
        sql.append(" VRM.TOTAL_DEFECT_QTY, ");
        sql.append(" VRM.YIELD_PERCENT, ");
        sql.append(" VRM.DPMO, ");

        sql.append(" VR.Q_OVERALL, ");
        sql.append(" VR.Q_3_MONTH, ");
        sql.append(" VR.Q_6_MONTH, ");
        sql.append(" VR.Q_12_MONTH, ");

        sql.append(" VRM.DELIVERY_1_MONTH, ");
        sql.append(" VRM.DELIVERY_3_MONTH, ");
        sql.append(" VRM.DELIVERY_6_MONTH, ");
        sql.append(" VRM.DELIVERY_12_MONTH, ");

        sql.append(" VR.OVERALL, ");
        sql.append(" VR.O_3_MONTH, ");
        sql.append(" VR.O_6_MONTH, ");
        sql.append(" VR.O_12_MONTH, ");

        sql.append(" VRA.RI_ACTIVITY, ");
        sql.append(" VRA.PO_ACTIVITY, ");
        sql.append(" VRA.NC_ACTIVITY, ");

        switch (calcType) {
            case PART_NUMBER:
                sql.append(" VR.PART_NUMBER, ");
                sql.append(" null as COMM_REF, ");
                break;
            case COMMODITY:
                sql.append(" null as PART_NUMBER, ");
                sql.append(" VR.COMM_REF, ");
                break;
            default :   //SUPPLIER
                sql.append(" null as PART_NUMBER, ");
                sql.append(" null as COMM_REF, ");
                break;
        }
        sql.append(" VR.ACTIVITY, ");
        sql.append(" VRA.RI_QUALITY_ACTIVITY ");
        sql.append(String.format("FROM %s VR ", targetTable));
        sql.append(String.format(" left outer join SR_VENDOR_RATE_ACTIVITY VRA on (VRA.RATE_FK = %s) and (VRA.RATING_TYPE = %s) ", targetPkField, ratingType));
        sql.append(String.format(" left outer join SR_VENDOR_RATE_QM VRM on (VRM.RATE_FK = %s) and (VRM.RATING_TYPE = %s) ", targetPkField, ratingType));
        sql.append(" WHERE (VR.BUSINESS_UNIT = :BUSINESS_UNIT) ");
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
            default:
                break;
        }
        
        if (sYear.equals(eYear)) {
            sql.append("  AND (((VR.R_YR = :START_YEAR) AND (VR.R_MNT < :START_MONTH)) AND ((VR.R_YR = :END_YEAR) AND (VR.R_MNT >= :END_MONTH))) ");
        }
        else {
            sql.append("  AND (((VR.R_YR = :START_YEAR) AND (VR.R_MNT < :START_MONTH)) ");
            sql.append("       OR ((VR.R_YR <= :START_YEAR_MIN_1) AND (VR.R_YR > :END_YEAR)) ");
            sql.append("       OR ((VR.R_YR = :END_YEAR) AND (VR.R_MNT >= :END_MONTH))) ");
        }
        if(filterCriteria != null){
            if(!StringHelper.isNullorEmpty(filterCriteria.getQualOneMonth())){
                sql.append("  AND VR.Q_OVERALL ").append(filterCriteria.getQualOneMonth());
            }
            if(!StringHelper.isNullorEmpty(filterCriteria.getQualThreeMonth())){
                sql.append("  AND VR.Q_3_MONTH ").append(filterCriteria.getQualThreeMonth());
            }
            if(!StringHelper.isNullorEmpty(filterCriteria.getQualSixMonth())){
                sql.append("  AND VR.Q_6_MONTH ").append(filterCriteria.getQualSixMonth());
            }
            if(!StringHelper.isNullorEmpty(filterCriteria.getQualTwelveMonth())){
                sql.append("  AND VR.Q_12_MONTH ").append(filterCriteria.getQualTwelveMonth());
            }
            
            if(!StringHelper.isNullorEmpty(filterCriteria.getDelOneMonth())){
                sql.append("  AND VRM.DELIVERY_1_MONTH ").append(filterCriteria.getDelOneMonth());
            }
            if(!StringHelper.isNullorEmpty(filterCriteria.getDelThreeMonth())){
                sql.append("  AND VRM.DELIVERY_3_MONTH ").append(filterCriteria.getDelThreeMonth());
            }
            if(!StringHelper.isNullorEmpty(filterCriteria.getDelSixMonth())){
                sql.append("  AND VRM.DELIVERY_6_MONTH ").append(filterCriteria.getDelSixMonth());
            }
            if(!StringHelper.isNullorEmpty(filterCriteria.getDelTwelveMonth())){
                sql.append("  AND VRM.DELIVERY_12_MONTH ").append(filterCriteria.getDelTwelveMonth());
            }
            
            
            if(!StringHelper.isNullorEmpty(filterCriteria.getOverallOneMonth())){
                sql.append("  AND VR.OVERALL ").append(filterCriteria.getOverallOneMonth());
            }
            if(!StringHelper.isNullorEmpty(filterCriteria.getOverallThreeMonth())){
                sql.append("  AND VR.O_3_MONTH ").append(filterCriteria.getOverallThreeMonth());
            }
            if(!StringHelper.isNullorEmpty(filterCriteria.getOverallSixMonth())){
                sql.append("  AND VR.O_6_MONTH ").append(filterCriteria.getOverallSixMonth());
            }
            if(!StringHelper.isNullorEmpty(filterCriteria.getOverallTwelveMonth())){
                sql.append("  AND VR.O_12_MONTH ").append(filterCriteria.getOverallTwelveMonth());
            }
        }
        sql.append(" ORDER BY VR.R_YR DESC, VR.R_MNT DESC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("SUPPLIER", supplier);
        if (bySiteCode) {
            query.setParameter("SITE_CODE", siteCode);
        }

        switch (calcType) {
            /* vendor is by default, so not used here */
            case PART_NUMBER:
                query.setParameter("PART_NUMBER", partNumber);
                break;
            case COMMODITY:
                query.setParameter("COMMODITY", commodity);
                break;
            default:
                break;
        }
        
        query.setParameter("START_YEAR", sYear);
        query.setParameter("START_MONTH", sMonth);
        query.setParameter("END_YEAR", eYear);
        query.setParameter("END_MONTH", eMonth);
        if (!sYear.equals(eYear)) {
            query.setParameter("START_YEAR_MIN_1", sYear-1);
        }

        List<Object[]> qryResponseList = query.list();
        List<SupplierRating> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            response.add(new SupplierRating(calcType, qryResponse)); 
        }
        return response;
    }
    
    
}
