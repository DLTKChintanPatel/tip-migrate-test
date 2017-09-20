/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.BaseVendorRate;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrVendorRate;
import com.tiptech.tipqadatamodel.domain.SrVendorRateActivity;
import com.tiptech.tipqadatamodel.domain.SrVendorRateCc;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQm;
import com.tiptech.tipqadatamodel.domain.SrVendorRatePn;
import com.tiptech.tipqadatamodel.domain.SrVendorRateQic;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "SupplierPerformanceDAO")
@Transactional
public class SupplierPerformanceDAO {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceDAO.class);
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    public List<SpSupplierSearch> getSuppliersForRating(SupplierPerformanceRequestDTO request) {
        StringBuilder sql = new StringBuilder(2048);

        Boolean bySupplier = (!StringHelper.isNullorEmpty(request.getSupplier()) && !request.getSupplier().contains("%"));

        if (StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append("SELECT DISTINCT V.V_NUMBER as supplier, null as distributionGroup, null as partNumber, null as commodity ");
            sql.append("FROM G_VENDOR V ");
            sql.append("WHERE (1=1) ");
        }
        else {
            sql.append("SELECT DISTINCT V.V_NUMBER as supplier, R.LETTER_GROUP as disributionGroup, null as partNumber, null as commodity ");
            sql.append("FROM G_VENDOR V, G_VENDOR_REPORT_SETUP R ");
            sql.append("WHERE (V.V_NUMBER = R.SUPPLIER) AND (V.BUSINESS_UNIT = R.BUSINESS_UNIT) AND (R.R_STATUS = 'A') ");
        }
        if (bySupplier) {
            sql.append("AND (V.V_NUMBER = :SUPPLIER) ");
        }
        else {
            sql.append("AND (V.V_NUMBER IS NOT NULL) ");
        }
        
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append("AND R.LETTER_GROUP = :LETTER_GROUP ");
        }

        sql.append(" AND (V.R_STATUS = 'A') ");
        sql.append(" AND (V.V_STATUS <> 'D') ");    //Only (A)pproved and (U)napproved suppliers; no (D)isapproved
        sql.append(" AND (V.BUSINESS_UNIT = :BU) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        if (bySupplier) {
            query.setParameter("SUPPLIER", request.getSupplier());
        }
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            query.setParameter("LETTER_GROUP", request.getPrintGroup());
        }
        query.setParameter("BU", request.getBusinessUnit());

        List<Object[]> qryResponseList = query.list();
        List<SpSupplierSearch> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            response.add(new SpSupplierSearch(qryResponse, 
                    SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER));
        }
        return response;
    }

    public BaseVendorRate getSupplierRating(SpSupplierSearch spSupplierSearch, 
            String ratingMonth, String ratingYear, String businessUnit, String siteCode) {
        
        Class vrClass;
        switch (spSupplierSearch.getCalcType()) {
            case PART_NUMBER:
                vrClass = SrVendorRatePn.class;
                break;
            case COMMODITY:
                vrClass = SrVendorRateCc.class;
                break;
            default :   //SUPPLIER
                vrClass = SrVendorRate.class;
                break;
        }
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(vrClass);
        cr.add(Restrictions.eq("VNumber", spSupplierSearch.getSupplier()));
        if (!StringHelper.isNullorEmpty(siteCode)) {
            cr.add(Restrictions.eq("siteCode", siteCode));
        }
        else {
            cr.add(Restrictions.or(Restrictions.isNull("siteCode"), Restrictions.eq("siteCode", "")));
        }

        cr.add(Restrictions.eq("RMnt", Long.parseLong(ratingMonth)));
        cr.add(Restrictions.eq("RYr", Long.parseLong(ratingYear)));
            
        if (vrClass.equals(SrVendorRatePn.class) && (!StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber()))) {
            cr.add(Restrictions.eq("partNumber", spSupplierSearch.getPartNumber()));
        }
        else if (vrClass.equals(SrVendorRateCc.class) && (!StringHelper.isNullorEmpty(spSupplierSearch.getCommodity()))) {
            cr.add(Restrictions.eq("commRef", spSupplierSearch.getCommodity()));
        }
        cr.add(Restrictions.eq("businessUnit", businessUnit));

        BaseVendorRate queryResult = (BaseVendorRate) cr.uniqueResult();
        return queryResult;
    }
    
    public SrVendorRateActivity getSupplierRatingActivity(BaseVendorRate baseVendorRate, 
            SpSupplierSearch spSupplierSearch) {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRateActivity.class);
        cr.add(Restrictions.eq("ratingType", spSupplierSearch.getCalcType().toString().substring(0, 1)));
        cr.add(Restrictions.eq("VNumber", baseVendorRate.getVNumber()));
        if (!StringHelper.isNullorEmpty(baseVendorRate.getSiteCode())) {
            cr.add(Restrictions.eq("siteCode", baseVendorRate.getSiteCode()));
        }
        else {
            cr.add(Restrictions.or(Restrictions.isNull("siteCode"), Restrictions.eq("siteCode", "")));
        }
        if (!StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            cr.add(Restrictions.eq("partNumber", spSupplierSearch.getPartNumber()));
        }
        if (!StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            cr.add(Restrictions.eq("commRef", spSupplierSearch.getCommodity()));
        }
        cr.add(Restrictions.eq("RYr", baseVendorRate.getRYr()));
        cr.add(Restrictions.eq("RMnt", baseVendorRate.getRMnt()));
        cr.add(Restrictions.eq("businessUnit", baseVendorRate.getBusinessUnit()));
        SrVendorRateActivity queryResult = (SrVendorRateActivity) cr.uniqueResult();
        return queryResult;
    }
    
    public SrVendorRateActivity getSupplierRatingActivity(long rateFk, String ratingType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRateActivity.class);
        cr.add(Restrictions.eq("rateFk", rateFk));
        cr.add(Restrictions.eq("ratingType", ratingType));
        SrVendorRateActivity queryResult = (SrVendorRateActivity) cr.uniqueResult();
        return queryResult;
    }
    
    public SrVendorRateQm getSupplierRatingQm(BaseVendorRate baseVendorRate, 
            SpSupplierSearch spSupplierSearch) {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRateQm.class);
        cr.add(Restrictions.eq("ratingType", spSupplierSearch.getCalcType().toString().substring(0, 1)));
        cr.add(Restrictions.eq("VNumber", baseVendorRate.getVNumber()));
        if (!StringHelper.isNullorEmpty(baseVendorRate.getSiteCode())) {
            cr.add(Restrictions.eq("siteCode", baseVendorRate.getSiteCode()));
        }
        else {
            cr.add(Restrictions.or(Restrictions.isNull("siteCode"), Restrictions.eq("siteCode", "")));
        }
        if (!StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            cr.add(Restrictions.eq("partNumber", spSupplierSearch.getPartNumber()));
        }
        if (!StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            cr.add(Restrictions.eq("commRef", spSupplierSearch.getCommodity()));
        }
        cr.add(Restrictions.eq("RYr", baseVendorRate.getRYr()));
        cr.add(Restrictions.eq("RMnt", baseVendorRate.getRMnt()));
        cr.add(Restrictions.eq("businessUnit", baseVendorRate.getBusinessUnit()));
        SrVendorRateQm queryResult = (SrVendorRateQm) cr.uniqueResult();
        return queryResult;
    }
    
    public SrVendorRateQm getSupplierRatingQm(long rateFk, String ratingType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRateQm.class);
        cr.add(Restrictions.eq("rateFk", rateFk));
        cr.add(Restrictions.eq("ratingType", ratingType));
        SrVendorRateQm queryResult = (SrVendorRateQm) cr.uniqueResult();
        return queryResult;
    }
    
    public long saveSrVendorRate(SpSupplierSearch spSupplierSearch, 
            BaseVendorRate baseVendorRate) throws Exception {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        long rateFk = 0L;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            switch (spSupplierSearch.getCalcType()) {
                case PART_NUMBER:
                    SrVendorRatePn vrPn = new SrVendorRatePn();
                    BeanUtils.copyProperties(baseVendorRate, vrPn);
                    vrPn.setPartNumber(spSupplierSearch.getPartNumber());
                    session.save(vrPn);
                    rateFk = vrPn.getSrVendorRatePnPk()+1;
                    tx.commit();
                    break;
                case COMMODITY:
                    SrVendorRateCc vrCc = new SrVendorRateCc();
                    BeanUtils.copyProperties(baseVendorRate, vrCc);
                    vrCc.setCommRef(spSupplierSearch.getCommodity());
                    session.save(vrCc);
                    rateFk = vrCc.getSrVendorRateCcPk()+1;
                    tx.commit();
                    break;
                default :   //SUPPLIER
                    SrVendorRate vr = new SrVendorRate();
                    BeanUtils.copyProperties(baseVendorRate, vr);
                    session.save(vr);
                    rateFk = vr.getSrVendorRatePk()+1;
//                    session.save((SrVendorRate)baseVendorRate);
//                    rateFk = ((SrVendorRate)baseVendorRate).getSrVendorRatePk()+1;
                    tx.commit();
                    break;
            }
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
        return rateFk;
    } 
    
    public void saveSrVendorRateQm(SrVendorRateQm srVendorRateQm) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.save(srVendorRateQm);
            tx.commit();
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }      
    } 
    
    public void saveSrVendorRateActivity(SrVendorRateActivity srVendorRateActivity) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.save(srVendorRateActivity);
            tx.commit();
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }      
    } 
    
    public void saveSrVendorRateQic(SrVendorRateQic srVendorRateQic) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.save(srVendorRateQic);
            tx.commit();
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();

            }


            session.close();
            throw e;
        }      
    }
    
}    /* for RECEIVE or PO only */
    public Boolean isSupplerDormant(String supplier, 
            String businessUnit, 
            String siteCode, 
            int startYear, 
            int startMonth,
            int endYear, 
            int endMonth, 
            String calcByActiveOrCalendar, 
            SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, 
            String partNumber, 
            String commodity,
            Boolean bySiteCode,
            EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE activityType) {  /* RECEIVE or PO */
        
        String ratingType;
        switch (calcType) {
            case PART_NUMBER:
                ratingType = "P";
                break;
            case COMMODITY:
                ratingType = "V";
                break;
            default :   //SUPPLIER
                ratingType = "C";
                break;
        }

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorRateActivity.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ratingType", ratingType));
        cr.add(Restrictions.eq("VNumber", supplier));
        
        if (bySiteCode) {
            if (StringHelper.isNullorEmpty(siteCode)) {
                cr.add(Restrictions.or(Restrictions.isNull("siteCode"), Restrictions.eq("siteCode", "")));
            } 
            else {
                cr.add(Restrictions.eq("siteCode", siteCode));
            }
        }
        
        switch (calcType) {
            /* vendor is by default, so not used here */
            case PART_NUMBER:
                cr.add(Restrictions.eq("partNumber", partNumber));
                break;
            case COMMODITY:
                cr.add(Restrictions.eq("commRef", commodity));
                break;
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
        
        String activityField = "";
        if (activityType.equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE)) {
            activityField = "riActivity";
        }
        else if (activityType.equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.PO)) {
            activityField = "poActivity";
        }
        if ("A".equals(calcByActiveOrCalendar)) {
            cr.add(Restrictions.eq(activityField, activityType.toString().substring(0, 1)));
        }
        else {
            List<String> activityList = new ArrayList<>();
            activityList.add(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE.toString().substring(0, 1));
            activityList.add(activityType.toString().substring(0, 1));  //R or P
            cr.add(Restrictions.in(activityField, activityList));
        }

        cr.setProjection(Projections.rowCount());
        Long rowCount = (Long) cr.uniqueResult();
        return (rowCount > 0L);
    }
    
    
}
