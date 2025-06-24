// LINT_TAG 1BC577B03880C0354A9B956E50437C4A1ECAF6AC08DBA9E07CDFE79B9664F8EC
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SupplierMonthlyResult;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.SRVendorRateQmDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.lang.annotation.Native;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Rich Werning
 */

@Repository(value = "SupplierRatingDAO")
@Transactional
public class SupplierRatingDAO {
    final static Logger logger = LogManager.getLogger(SupplierRatingDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<SupplierRating> getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
        SupplierMonthlyResultRequestDTO request, boolean manageBySiteCode) {
        StringBuilder sql = new StringBuilder(2048);

        String targetTable;
        String targetPkField;
        String ratingType;
        switch (calcType) {
            case PART_NUMBER:
                targetTable = "SR_VENDOR_RATE_PN";
                targetPkField = "SR_VENDOR_RATE_PN_PK";
                ratingType = "P";
                break;
            case COMMODITY:
                targetTable = "SR_VENDOR_RATE_CC";
                targetPkField = "SR_VENDOR_RATE_CC_PK";
                ratingType = "C";
                break;
            default :   //SUPPLIER
                targetTable = "SR_VENDOR_RATE";
                targetPkField = "SR_VENDOR_RATE_PK";
                ratingType = "S";
                break;
        }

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
        sql.append("\n");
        sql.append(String.format("FROM %s VR \n", targetTable));
        sql.append(String.format("LEFT OUTER JOIN SR_VENDOR_RATE_ACTIVITY VRA ON (VRA.RATE_FK = %s) \n", targetPkField));
        sql.append(String.format("       AND (VRA.RATING_TYPE = '%s') \n", ratingType));
        sql.append(String.format("LEFT OUTER JOIN SR_VENDOR_RATE_QM VRM ON (VRM.RATE_FK = %s) \n", targetPkField));
        sql.append(String.format("       AND (VRM.RATING_TYPE = '%s') \n", ratingType));
        
        sql.append("WHERE (VR.BUSINESS_UNIT = :BUSINESS_UNIT) ");
        sql.append("AND (VR.V_NUMBER = :SUPPLIER) ");

        if ( !StringUtils.isEmpty(request.getSiteCode()) && manageBySiteCode) { // Only exclude site_code from select if null, empty means it's a rollup value
            sql.append(" AND (VR.SITE_CODE = :SITE_CODE) ");
        }

        if (!StringHelper.isNullorEmpty(request.getRatingMonth())) {
            sql.append("AND (VR.R_MNT = :RATE_MNT) ");
        }
        if (!StringHelper.isNullorEmpty(request.getRatingYear())) {
            sql.append("AND (VR.R_YR = :RATE_YR) ");
        }
        sql.append("\n");
        sql.append("ORDER BY VR.R_YR DESC, VR.R_MNT DESC");
        
        logger.debug("getSupplierRating: \n" + sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
        query.setParameter("SUPPLIER", request.getSupplier().get(0));
        if ( !StringUtils.isEmpty(request.getSiteCode()) && manageBySiteCode ) { // Only exclude site_code from select if null, empty means it's a rollup value
            query.setParameter("SITE_CODE", request.getSiteCode());
        }

        if (!StringHelper.isNullorEmpty(request.getRatingMonth())) {
            query.setParameter("RATE_MNT", request.getRatingMonth());
        }
        if (!StringHelper.isNullorEmpty(request.getRatingYear())) {
            query.setParameter("RATE_YR", request.getRatingYear());
        }

        List<Object[]> qryResponseList = query.list();
        List<SupplierRating> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            response.add(new SupplierRating(calcType, qryResponse));
        }
        return response;
    }

    public List<SupplierMonthlyResult> getMonthlyResults(SupplierMonthlyResultRequestDTO request,
            List<String> businessUnitMBUList, int limit) {
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append(" SELECT DISTINCT V.V_NUMBER, V.V_NAME, V.V_STATUS, V.PARENT_V_NUMBER, S.APP_CLASS, S.SITE_CODE ");
        sql.append(" FROM G_VENDOR V ");
        sql.append(" LEFT JOIN G_VENDOR_REPORT_SETUP R ON ");
        sql.append(" ((V.V_NUMBER = R.SUPPLIER) AND (V.BUSINESS_UNIT = R.BUSINESS_UNIT) AND (R.R_STATUS = 'A')) ");
        sql.append(" LEFT JOIN G_VENDOR_SURVEY S ON \t((V.V_NUMBER = S.SUPPLIER) AND (V.BUSINESS_UNIT = S.BUSINESS_UNIT))  ");
        sql.append(" WHERE ");
        sql.append("  (V.BUSINESS_UNIT IN (:BU_LIST)) ");
        sql.append("  AND (V.R_STATUS = 'A') ");
        List<String> supList = request.getSupplier();
        if ( supList != null && supList.size() > 0 ) {
            if(supList.size() == 1) {
                String supplier =  supList.get(0);
                if(supplier.contains("%") || supplier.contains("_")) {
                    sql.append("  AND (V.V_NUMBER LIKE (:SUPPLIER)) ");
                } else {
                    sql.append("  AND (V.V_NUMBER = (:SUPPLIER)) ");
                }
            } else {
                sql.append("  AND (V.V_NUMBER IN (:SUPPLIERS)) ");
            }

        }
        if (!StringHelper.isNullorEmpty(request.getSupplierName())) {
            if(request.getSupplierName().contains("%") ||request.getSupplierName().contains("_")) {
                sql.append("  AND (V.V_NAME LIKE :SUPPLIER_NAME) ");
            } else {
                sql.append("  AND (V.V_NAME = :SUPPLIER_NAME) ");
            }
        }
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            if(request.getPrintGroup().contains("%") ||request.getPrintGroup().contains("_")) {
                sql.append("  AND (R.LETTER_GROUP LIKE :LETTER_GROUP) ");
            } else {
                sql.append("  AND (R.LETTER_GROUP = :LETTER_GROUP) ");
            }
        }
        if (!StringHelper.isNullorEmpty(request.getParentSupplierId())) {
            if(request.getParentSupplierId().contains("%") ||request.getParentSupplierId().contains("_")) {
                sql.append("  AND (V.PARENT_V_NUMBER LIKE :PARENT_SUPPLIER) ");
            } else {
                sql.append("  AND (V.PARENT_V_NUMBER = :PARENT_SUPPLIER) ");
            }
        }
        if (!StringHelper.isNullorEmpty(request.getSupplierType())) {
                sql.append("  AND (V.V_TYPE = :SUPPLIER_TYPE) ");
        }
        if (!StringHelper.isNullorEmpty(request.getSurveyApprovalClass())) {
            if(request.getSurveyApprovalClass().contains("%") || request.getSurveyApprovalClass().contains("_")) {
                sql.append("  AND (S.APP_CLASS LIKE :SURVEY_APPROVAL_CLASS) ");
            } else {
                sql.append("  AND (S.APP_CLASS = :SURVEY_APPROVAL_CLASS) ");
            }
        }
        if (!StringHelper.isNullorEmpty(request.getSupplierCategory())) {
                sql.append("  AND (V.SR_CATEGORY = :SR_CATEGORY) ");
        }
        if (!StringHelper.isNullorEmpty(request.getCity())) {
            if(request.getCity().contains("%") || request.getCity().contains("_")) {
                sql.append("  AND V.V_NUMBER IN (SELECT V_NUMBER FROM G_VENDOR_SITES WHERE (BUSINESS_UNIT = :BUSINESS_UNIT) AND (CITY LIKE :CITY)) ");
            } else {
                sql.append("  AND V.V_NUMBER IN (SELECT V_NUMBER FROM G_VENDOR_SITES WHERE (BUSINESS_UNIT = :BUSINESS_UNIT) AND (CITY = :CITY)) ");
            }
        }
        if (!StringHelper.isNullorEmpty(request.getState())) {
            if(request.getState().contains("%") || request.getState().contains("_")) {
                sql.append("  AND V.V_NUMBER IN (SELECT V_NUMBER FROM G_VENDOR_SITES WHERE (BUSINESS_UNIT = :BUSINESS_UNIT) AND (STATE LIKE :STATE)) ");
            } else {
                sql.append("  AND V.V_NUMBER IN (SELECT V_NUMBER FROM G_VENDOR_SITES WHERE (BUSINESS_UNIT = :BUSINESS_UNIT) AND (STATE = :STATE)) ");
            }
        }

        // AND (
        //      (V.V_NUMBER IN 
        //        (SELECT T.V_NUMBER FROM SR_VENDOR_RATE T, SR_VENDOR_RATE_ACTIVITY A 
        //         WHERE (A.BUSINESS_UNIT = T.BUSINESS_UNIT) AND (A.V_NUMBER = T.V_NUMBER) AND (A.R_MNT = T.R_MNT) AND (A.R_YR = T.R_YR) AND (A.RI_ACTIVITY = 'R') 
        //           AND (T.BUSINESS_UNIT = 'ORA') AND (T.R_MNT = '9') AND (T.R_YR = '2017')))
        //       OR (V.V_NUMBER IN 
        //        (SELECT T.V_NUMBER FROM SR_VENDOR_RATE_PN T, SR_VENDOR_RATE_ACTIVITY A 
        //         WHERE (A.BUSINESS_UNIT = T.BUSINESS_UNIT) AND (A.V_NUMBER = T.V_NUMBER) AND (A.R_MNT = T.R_MNT) AND (A.R_YR = T.R_YR) AND (A.RI_ACTIVITY = 'R') 
        //           AND (T.BUSINESS_UNIT = 'ORA') AND (T.R_MNT = '9') AND (T.R_YR = '2017')))
        //       OR (V.V_NUMBER IN 
        //        (SELECT T.V_NUMBER FROM SR_VENDOR_RATE_CC T, SR_VENDOR_RATE_ACTIVITY A 
        //         WHERE (A.BUSINESS_UNIT = T.BUSINESS_UNIT) AND (A.V_NUMBER = T.V_NUMBER) AND (A.R_MNT = T.R_MNT) AND (A.R_YR = T.R_YR) AND (A.RI_ACTIVITY = 'R') 
        //           AND (T.BUSINESS_UNIT = 'ORA') AND (T.R_MNT = '9') AND (T.R_YR = '2017')))
        //     )
        if (!StringHelper.isNullorEmpty(request.getRiActivity())
                || !StringHelper.isNullorEmpty(request.getRiQualityActivity())
                || !StringHelper.isNullorEmpty(request.getRatingMonth())
                || !StringHelper.isNullorEmpty(request.getRatingYear())) {
            StringBuilder vr = new StringBuilder(2048);
            vr.append("(V.V_NUMBER IN (SELECT T.V_NUMBER FROM %s T, SR_VENDOR_RATE_ACTIVITY A " )
                    .append("WHERE (A.BUSINESS_UNIT = T.BUSINESS_UNIT) AND (A.V_NUMBER = T.V_NUMBER) AND (A.R_MNT = T.R_MNT) AND (A.R_YR = T.R_YR) ")
                    .append(" AND (T.BUSINESS_UNIT = :BUSINESS_UNIT) ");
            if (!StringHelper.isNullorEmpty(request.getRiActivity())) {
                vr.append(" AND (A.RI_ACTIVITY = :RI_ACTIVITY) ");
            }
            if (!StringHelper.isNullorEmpty(request.getRiQualityActivity())) {
                vr.append(" AND (A.RI_QUALITY_ACTIVITY = :QUALITY_ACTIVITY) ");
            }
            if (!StringHelper.isNullorEmpty(request.getRatingMonth())) {
                vr.append(" AND (T.R_MNT = :RATE_MNT) ");
            }
            if (!StringHelper.isNullorEmpty(request.getRatingYear())) {
                vr.append(" AND (T.R_YR = :RATE_YR) ");
            }
            vr.append("  )) ");
            sql.append("  AND ( ");
            sql.append(String.format(vr.toString(), "SR_VENDOR_RATE"));
            sql.append("  OR ").append(String.format(vr.toString(), "SR_VENDOR_RATE_PN"));
            sql.append("  OR ").append(String.format(vr.toString(), "SR_VENDOR_RATE_CC"));
            sql.append("  ) ");
        }

        sql.append(" ORDER BY V.V_NUMBER \n");

        logger.log(Level.DEBUG, sql.toString());
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("BU_LIST", businessUnitMBUList);
        if ( supList != null && supList.size() > 0 ) {
            logger.log(Level.DEBUG, supList);
            if(supList.size() == 1) {
                query.setParameter("SUPPLIER", supList.get(0));
            } else {
                query.setParameterList("SUPPLIERS", supList);
            }

        }
        if (!StringHelper.isNullorEmpty(request.getSupplierName())) {
            query.setParameter("SUPPLIER_NAME", request.getSupplierName());
        }
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            query.setParameter("LETTER_GROUP", request.getPrintGroup());
        }
        if (!StringHelper.isNullorEmpty(request.getParentSupplierId())) {
            query.setParameter("PARENT_SUPPLIER", request.getParentSupplierId());
        }
        if (!StringHelper.isNullorEmpty(request.getSupplierType())) {
            query.setParameter("SUPPLIER_TYPE", request.getSupplierType());
        }
        if (!StringHelper.isNullorEmpty(request.getSurveyApprovalClass())) {
            query.setParameter("SURVEY_APPROVAL_CLASS", request.getSurveyApprovalClass());
        }
        if (!StringHelper.isNullorEmpty(request.getSupplierCategory())) {
            query.setParameter("SR_CATEGORY", request.getSupplierCategory());
        }
        if (!StringHelper.isNullorEmpty(request.getCity())) {
            query.setParameter("CITY", request.getCity());
            query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
        }
        if (!StringHelper.isNullorEmpty(request.getState())) {
            query.setParameter("STATE", request.getState());
            query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
        }
        if (!StringHelper.isNullorEmpty(request.getRiActivity())
                || !StringHelper.isNullorEmpty(request.getRiQualityActivity())
                || !StringHelper.isNullorEmpty(request.getRatingMonth())
                || !StringHelper.isNullorEmpty(request.getRatingYear())) {
            query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
            if (!StringHelper.isNullorEmpty(request.getRiActivity())) {
                query.setParameter("RI_ACTIVITY", request.getRiActivity());
            }
            if (!StringHelper.isNullorEmpty(request.getRiQualityActivity())) {
                query.setParameter("QUALITY_ACTIVITY", request.getRiQualityActivity());
            }
            if (!StringHelper.isNullorEmpty(request.getRatingMonth())) {
                query.setParameter("RATE_MNT", request.getRatingMonth());
            }
            if (!StringHelper.isNullorEmpty(request.getRatingYear())) {
                query.setParameter("RATE_YR", request.getRatingYear());
            }
        }
        if (limit > 0) {
            query.setMaxResults(limit);
        }

        List<Object[]> qryResponseList = query.list();
        logger.log(Level.DEBUG, "qryResponseList size: " + qryResponseList.size());
        List<SupplierMonthlyResult> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            response.add(new SupplierMonthlyResult(qryResponse)); 
        }
        return response;
        
    }
    
//    public List<SrVendorRate> getSupplierRating(String VNumber, String businessUnit, String siteCode, Boolean activateBySiteCode) {
//        return getSupplierRating(VNumber, businessUnit, siteCode, activateBySiteCode, 0);
//    }
//
//    public List<SrVendorRate> getSupplierRating(String VNumber, String businessUnit, String siteCode, Boolean activateBySiteCode, long numberOfYears) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(SrVendorRate.class, "SVR");
//        cr.add(Restrictions.eq("SVR.VNumber", VNumber));
//        cr.add(Restrictions.eq("SVR.businessUnit", businessUnit));
//        if (activateBySiteCode) {
//            if (StringHelper.isNullorEmpty(siteCode)) {
//                cr.add(Restrictions.or(Restrictions.isNull("SVR.siteCode"), Restrictions.eq("SVR.siteCode", "")));
//            } else {
//                cr.add(Restrictions.eq("SVR.siteCode", siteCode));
//            }
//        }
//
//        if (numberOfYears > 0) {
//            String years = Long.toString(numberOfYears);
//
//            Projection max = Projections.sqlProjection("max(R_YR) - " + years + " as YEARS", new String[] { "YEARS" },
//                    new Type[] {INTEGER});
//
//            DetachedCriteria maxYears = DetachedCriteria.forClass(SrVendorRate.class, "sub")
//                .setProjection(max)
//                .add(Property.forName("sub.VNumber").eqProperty("SVR.VNumber"))
//                .add(Property.forName("sub.businessUnit").eqProperty("SVR.businessUnit"));
//
//            cr.add(Property.forName("SVR.RYr").ge(maxYears));
//        }
//
//        cr.addOrder(Order.desc("SVR.RYr"));
//        cr.addOrder(Order.desc("SVR.RMnt"));
//        cr.addOrder(Order.asc("SVR.siteCode"));
//        List SrVendorRateList = cr.list();
//        return SrVendorRateList;
//    }

//    public SupplierRatingDTO getCurrentRatingBySupplier(String supplierNumber, String siteCode, String businessUnit, boolean bySiteCode){
//        StringBuilder sql = new StringBuilder(2048);
//        sql.append(" SELECT SVR.V_NUMBER, SVR.SITE_CODE, SVR.BUSINESS_UNIT, SVR.R_MNT, SVR.R_YR ,SVR.OVERALL, SVR.O_3_MONTH, SVR.O_6_MONTH, SVR.O_12_MONTH, SVR.Q_OVERALL, SVR.Q_3_MONTH, SVR.Q_6_MONTH, SVR.Q_12_MONTH, QM.DELIVERY_1_MONTH, QM.DELIVERY_3_MONTH, QM.DELIVERY_6_MONTH, QM.DELIVERY_12_MONTH, ACT.RI_ACTIVITY, ACT.PO_ACTIVITY, ACT.NC_ACTIVITY \n" +
//                    "  FROM SR_VENDOR_RATE SVR, SR_VENDOR_RATE_QM QM, SR_VENDOR_RATE_ACTIVITY ACT WHERE \n" +
//                    "    SVR.V_NUMBER = :SUPPLIER AND \n");
//        if (bySiteCode && !StringHelper.isNullorEmpty(siteCode)) {
//            sql.append("  SVR.SITE_CODE = :SITE_CODE AND \n");
//        }
//        else {
//            sql.append(" ((SVR.SITE_CODE = '') OR (SVR.SITE_CODE is NULL)) AND \n");
//        }
//        sql.append( "    SVR.BUSINESS_UNIT = :BUSINESS_UNIT AND\n" +
//                    "    QM.RATE_FK = SVR.SR_VENDOR_RATE_PK AND\n" +
//                    "    ACT.RATE_FK = SVR.SR_VENDOR_RATE_PK \n" +
//                    "    ORDER BY SVR.R_YR DESC, SVR.R_MNT DESC");
//
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery query = session.createNativeQuery(sql.toString());
//        query.setParameter("SUPPLIER", supplierNumber);
//        if (bySiteCode && !StringHelper.isNullorEmpty(siteCode)) {
//            query.setParameter("SITE_CODE", siteCode);
//        }
//        query.setParameter("BUSINESS_UNIT", businessUnit);
//        List<Object[]> resultList = query.list();
//        SupplierRatingDTO currentRating = null;
//        Object[] queryResult = null;
//        if(resultList.size()>0){
//            queryResult = resultList.get(0);
//        }
//        if(queryResult != null){
//            currentRating = new SupplierRatingDTO();
//            currentRating.setVNumber((String)queryResult[0]);
//            currentRating.setSiteCode((String)queryResult[1]);
//            currentRating.setBusinessUnit((String)queryResult[2]);
//            currentRating.setRMnt((queryResult[3] != null )?((BigDecimal)queryResult[3]).longValueExact():0);
//            currentRating.setRYr((queryResult[4] != null )?((BigDecimal)queryResult[4]).longValueExact():0);
//            currentRating.setOverall((BigDecimal)queryResult[5]);
//            currentRating.setO3Month((BigDecimal)queryResult[6]);
//            currentRating.setO6Month((BigDecimal)queryResult[7]);
//            currentRating.setO12Month((BigDecimal)queryResult[8]);
//            currentRating.setQOverall((BigDecimal)queryResult[9]);
//            currentRating.setQ3Month((BigDecimal)queryResult[10]);
//            currentRating.setQ6Month((BigDecimal)queryResult[11]);
//            currentRating.setQ12Month((BigDecimal)queryResult[12]);
//            currentRating.setDelivery1Month((BigDecimal)queryResult[13]);
//            currentRating.setDelivery3Month((BigDecimal)queryResult[14]);
//            currentRating.setDelivery6Month((BigDecimal)queryResult[15]);
//            currentRating.setDelivery12Month((BigDecimal)queryResult[16]);
//            currentRating.setRiActivity((String)queryResult[17]);
//            currentRating.setPoActivity((String)queryResult[18]);
//            currentRating.setNcActivity((String)queryResult[19]);
//        }
//        return currentRating;
//    }
//
    public SrVendorLetter getChartPeriods(List<String> businessUnits) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("select SR_VENDOR_LETTER.* from SR_VENDOR_LETTER ");
        sql.append(" where CONFIG_NAME = ");
        sql.append(" (select CONFIG_NAME from SR_VENDOR_LETTER ");
        sql.append(" where (BUSINESS_UNIT = :BUSINESS_UNIT) and (USE_AS_PORTAL_DEFAULT = 'T'))");
        sql.append(" and (BUSINESS_UNIT in :BUSINESS_UNITS)");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SrVendorLetter.class);

        query.setParameter("BUSINESS_UNIT", businessUnits.get(0));

        query.setParameterList("BUSINESS_UNITS", businessUnits);

        SrVendorLetter queryResult = (SrVendorLetter) query.uniqueResult();

        return queryResult;
    }

     public List<SRVendorRateQmDTO> getSupplierRatingForReport(String businessUnit, String supplierNumber, String siteCode) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT " +
                "R.V_NUMBER,\n" +
                "R.R_YR,\n" +
                "R.R_MNT,\n" +
                "R.ACTIVITY,\n" +
                "R.B_C,\n" +
                "R.L_T,\n" +
                "R.Q_R,\n" +
                "R.D_R,\n" +
                "R.P_R,\n" +
                "R.O_R,\n" +
                "R.QTY_ACC,\n" +
                "R.QTY_REJ,\n" +
                "R.QTY_TOTAL,\n" +
                "R.QTY_PERCENT_ACC,\n" +
                "R.LOT_ACC,\n" +
                "R.LOT_REJ,\n" +
                "R.LOT_PERCENT_ACC,\n" +
                "R.QTY_EARLY,\n" +
                "R.QTY_LATE,\n" +
                "R.PERCENT_EARLY,\n" +
                "R.PERCENT_LATE,\n" +
                "R.RI_DELIVERY,\n" +
                "R.RI_QUALITY,\n" +
                "R.NC_QTY,\n" +
                "R.NC_QTY_PCS,\n" +
                "R.NC_QTY_PROD,\n" +
                "R.NC_QTY_PCS_PROD,\n" +
                "R.NC_RECEIVING,\n" +
                "R.NC_PRODUCTION,\n" +
                "R.CA_LATE_ACTION,\n" +
                "R.CA_LATE_RESPONSE,\n" +
                "R.CA_TOTAL,\n" +
                "R.CA_RATE,\n" +
                "R.Q_OVERALL,\n" +
                "R.Q_3_MONTH,\n" +
                "R.Q_12_MONTH,\n" +
                "R.OVERALL,\n" +
                "R.O_3_MONTH,\n" +
                "R.O_12_MONTH,\n" +
                "R.LOT_EARLY,\n" +
                "R.LOT_LATE,\n" +
                "R.LOT_TOTAL,\n" +
                "R.O_6_MONTH,\n" +
                "R.Q_6_MONTH,\n" +
                "R.BUSINESS_UNIT,\n" +
                "R.CA_PENALTY,\n" +
                "R.SR_CATEGORY,\n" +
                "R.SR_CATEGORY_REV,\n" +
                "R.SITE_CODE,\n" +
                "R.SR_VENDOR_RATE_PK," +
                "NC_OVERALL_LOTS," +
                "NC_OVERALL_PIECES," +
                "NC_OVERALL_FINAL," +
                "CA_TASK_PLAN_LATE_ACTION," +
                "PO_QTY_ORDERED," +
                "PO_QTY_RECEIVED,\n" +
                "PO_QTY_OUTSTANDING,\n" +
                "PO_QTY_EARLY,\n" +
                "PO_QTY_LATE,\n" +
                "PO_PERCENT_OUTSTANDING,\n" +
                "PO_PERCENT_EARLY,\n" +
                "PO_PERCENT_LATE,\n" +
                "PO_DELIVERY\n" +
                "FROM SR_VENDOR_RATE R\n" +
                "LEFT OUTER JOIN SR_VENDOR_RATE_ACTIVITY VRA ON (VRA.RATE_FK = SR_VENDOR_RATE_PK) \n" +
                "       AND (VRA.RATING_TYPE = 'S') \n" +
                "LEFT OUTER JOIN SR_VENDOR_RATE_QM VRM ON (VRM.RATE_FK = SR_VENDOR_RATE_PK) \n" +
                "       AND (VRM.RATING_TYPE = 'S') \n" +
                "WHERE (R.BUSINESS_UNIT = :BUSINESS_UNIT) AND (R.V_NUMBER = :SUPPLIER) AND (R.SITE_CODE = :SITE_CODE) \n" +
                "ORDER BY R.R_YR DESC, R.R_MNT DESC");

        List<SRVendorRateQmDTO> result = new ArrayList<>();

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("SUPPLIER", supplierNumber);

        query.setParameter("BUSINESS_UNIT", businessUnit);

        query.setParameter("SITE_CODE", siteCode);

        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            SRVendorRateQmDTO record = new SRVendorRateQmDTO(element);
            result.add(record);
        }
        return result;

    }
}
