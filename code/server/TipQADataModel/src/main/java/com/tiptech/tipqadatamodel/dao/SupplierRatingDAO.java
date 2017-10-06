package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Rich Werning
 */

@Repository(value = "SupplierRatingDAO")
@Transactional
public class SupplierRatingDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<SupplierRating> getSupplierRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
        SupplierMonthlyResultRequestDTO request) {
        StringBuilder sql = new StringBuilder(2048);

        String targetTable;
        String targetPkField;
        switch (calcType) {
            case PART_NUMBER:
                targetTable = "SR_VENDOR_RATE_PN";
                targetPkField = "SR_VENDOR_RATE_PN_PK";
                break;
            case COMMODITY:
                targetTable = "SR_VENDOR_RATE_CC";
                targetPkField = "SR_VENDOR_RATE_CC_PK";
                break;
            default :   //SUPPLIER
                targetTable = "SR_VENDOR_RATE";
                targetPkField = "SR_VENDOR_RATE_PK";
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
                sql.append(" null as COMM_REF ");
                break;
            case COMMODITY:
                sql.append(" null as PART_NUMBER, ");
                sql.append(" VR.COMM_REF ");
                break;
            default :   //SUPPLIER
                sql.append(" null as PART_NUMBER, ");
                sql.append(" null as COMM_REF ");
                break;
        }

        sql.append(String.format("FROM %s VR ", targetTable));
        sql.append(String.format(" left outer join SR_VENDOR_RATE_ACTIVITY VRA on (VRA.RATE_FK = %s) ", targetPkField));
        sql.append(String.format(" left outer join SR_VENDOR_RATE_QM VRM on (VRM.RATE_FK = %s) ", targetPkField));

        sql.append(" WHERE ");
        sql.append(" (VR.BUSINESS_UNIT = :BUSINESS_UNIT) ");
        sql.append("  AND (VR.V_NUMBER = :SUPPLIER) ");


        if (request.getSiteCode()!=null) { // Only exclude site_code from select if null, empty means it's a rollup value
            sql.append("  AND (VR.SITE_CODE = :SITE_CODE) ");
        }

        if (!StringHelper.isNullorEmpty(request.getRatingMonth())) {
            sql.append("  AND (VR.R_MNT = :RATE_MNT) ");
        }
        if (!StringHelper.isNullorEmpty(request.getRatingYear())) {
            sql.append("  AND (VR.R_YR = :RATE_YR) ");
        }
        sql.append("ORDER BY VR.R_YR DESC, VR.R_MNT DESC");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
        query.setParameter("SUPPLIER", request.getSupplier());
        if (request.getSiteCode()!=null) { // Only exclude site_code from select if null, empty means it's a rollup value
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
//        SQLQuery query = session.createSQLQuery(sql.toString());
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
    public SrVendorLetter getChartPeriods(String aBusinessUnit, String aParentBU) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("select * from SR_VENDOR_LETTER ");
        sql.append(" where CONFIG_NAME = ");
        sql.append(" (select CONFIG_NAME from SR_VENDOR_LETTER ");
        sql.append(" where (BUSINESS_UNIT = :BUSINESS_UNIT) and (USE_AS_PORTAL_DEFAULT = 'T'))");
        sql.append(" and (BUSINESS_UNIT in (:BUSINESS_UNIT_LIST))");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.addEntity(SrVendorLetter.class);

        query.setParameter("BUSINESS_UNIT", aBusinessUnit);

        List<String> businessUnits = new ArrayList();
        businessUnits.add(aBusinessUnit);
        businessUnits.add(aParentBU);

        query.setParameterList("BUSINESS_UNIT_LIST", businessUnits);

        SrVendorLetter queryResult = (SrVendorLetter) query.uniqueResult();

        return queryResult;
    }

}
