// LINT_TAG FBE397217361AB5BE81DB7973BFC21CC8C6BA81D073ACB85CF8A2A75670927B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.TypedQuery;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */
@Repository(value = "SupplierPerformanceDAO")
@Transactional
public class SupplierPerformanceDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceDAO.class);
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;

    @Autowired
    private GVendorDAO gVendorDAO;
    
    public List<SpSupplierSearch> getSuppliersForRating(SupplierPerformanceRequestDTO request) {
        StringBuilder sql = new StringBuilder(2048);

        Boolean bySupplier = (!StringHelper.isNullorEmpty(request.getSupplier()) && !request.getSupplier().contentEquals("%")) && request.getRatingBySupplier();
        Boolean bySupplierSrCategory = !StringHelper.isNullorEmpty(request.getSrCategorySupplier()) && request.getRatingBySupplier();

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
        } else if (bySupplierSrCategory) {
            sql.append("AND (V.SR_CATEGORY = :SR_CATEGORY) ");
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
        NativeQuery query = session.createNativeQuery(sql.toString());

        if (bySupplier) {
            query.setParameter("SUPPLIER", request.getSupplier());
        } else if (bySupplierSrCategory) {
            query.setParameter("SR_CATEGORY", request.getSrCategorySupplier());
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
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<BaseVendorRate> criteria = builder.createQuery(vrClass);
        Root<BaseVendorRate> root = criteria.from(vrClass);

        List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("VNumber"), spSupplierSearch.getSupplier()));
        if (!StringHelper.isNullorEmpty(siteCode)) {
            predicates.add(builder.equal(root.get("siteCode"), siteCode));
        }
        else {
            Predicate predicateSiteIsNuLL = builder.isNull(root.get("siteCode"));
            Predicate predicateSiteEQ = builder.equal(root.get("siteCode"), "");
            predicates.add(builder.or(predicateSiteIsNuLL, predicateSiteEQ));
        }
        predicates.add(builder.equal(root.get("RMnt"), Long.parseLong(ratingMonth)));
        predicates.add(builder.equal(root.get("RYr"), Long.parseLong(ratingYear)));

        if (vrClass.equals(SrVendorRatePn.class) && (!isNull(spSupplierSearch.getPartNumber()))) {
            predicates.add(builder.equal(root.get("partNumber"), spSupplierSearch.getPartNumber()));
        }
        else if (vrClass.equals(SrVendorRateCc.class) && (!isNull(spSupplierSearch.getCommodity()))) {
            predicates.add(builder.equal(root.get("commRef"), spSupplierSearch.getCommodity()));
        }
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        BaseVendorRate queryResult = session.createQuery(criteria).getResultList().stream().findFirst().orElse(null);;
        return queryResult;
    }

    public SrVendorRate getSrVendorRate(BaseVendorRate baseVendorRate) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SrVendorRate> criteria = builder.createQuery(SrVendorRate.class);
        Root<SrVendorRate> root = criteria.from(SrVendorRate.class);
        List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("VNumber"), baseVendorRate.getVNumber()));
        if (!StringHelper.isNullorEmpty(baseVendorRate.getSiteCode())) {
            predicates.add(builder.equal(root.get("siteCode"), baseVendorRate.getSiteCode()));
        }
        else {
            Predicate predicateSiteIsNuLL = builder.isNull(root.get("siteCode"));
            Predicate predicateSiteEQ = builder.equal(root.get("siteCode"), "");
            predicates.add(builder.or(predicateSiteIsNuLL, predicateSiteEQ));
        }

        predicates.add(builder.equal(root.get("RMnt"), baseVendorRate.getRMnt()));
        predicates.add(builder.equal(root.get("RYr"), baseVendorRate.getRYr()));
        predicates.add(builder.equal(root.get("businessUnit"), baseVendorRate.getBusinessUnit()));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SrVendorRate queryResult = session.createQuery(criteria).getSingleResult();
        return queryResult;
    }

    public SrVendorRateCc getSrVendorRateCc(BaseVendorRate baseVendorRate, String commodity) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SrVendorRateCc> criteria = builder.createQuery(SrVendorRateCc.class);
        Root<SrVendorRateCc> root = criteria.from(SrVendorRateCc.class);
        List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("VNumber"), baseVendorRate.getVNumber()));
        if (!StringHelper.isNullorEmpty(baseVendorRate.getSiteCode())) {
            predicates.add(builder.equal(root.get("siteCode"), baseVendorRate.getSiteCode()));
        }
        else {
            Predicate predicateSiteIsNuLL = builder.isNull(root.get("siteCode"));
            Predicate predicateSiteEQ = builder.equal(root.get("siteCode"), "");
            predicates.add(builder.or(predicateSiteIsNuLL, predicateSiteEQ));
        }
        predicates.add(builder.equal(root.get("RMnt"), baseVendorRate.getRMnt()));
        predicates.add(builder.equal(root.get("RYr"), baseVendorRate.getRYr()));
        predicates.add(builder.equal(root.get("commRef"), commodity));
        predicates.add(builder.equal(root.get("businessUnit"), baseVendorRate.getBusinessUnit()));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SrVendorRateCc queryResult = session.createQuery(criteria).getSingleResult();
        return queryResult;
    }

    public SrVendorRatePn getSrVendorRatePn(BaseVendorRate baseVendorRate, String partNumber) {

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SrVendorRatePn> criteria = builder.createQuery(SrVendorRatePn.class);
        Root<SrVendorRatePn> root = criteria.from(SrVendorRatePn.class);
        List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("VNumber"), baseVendorRate.getVNumber()));
        if (!StringHelper.isNullorEmpty(baseVendorRate.getSiteCode())) {
            predicates.add(builder.equal(root.get("siteCode"), baseVendorRate.getSiteCode()));
        }
        else {
            Predicate predicateSiteIsNuLL = builder.isNull(root.get("siteCode"));
            Predicate predicateSiteEQ = builder.equal(root.get("siteCode"), "");
            predicates.add(builder.or(predicateSiteIsNuLL, predicateSiteEQ));
        }

        predicates.add(builder.equal(root.get("RMnt"), baseVendorRate.getRMnt()));
        predicates.add(builder.equal(root.get("RYr"), baseVendorRate.getRYr()));
        predicates.add(builder.equal(root.get("partNumber"), partNumber));
        predicates.add(builder.equal(root.get("businessUnit"), baseVendorRate.getBusinessUnit()));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SrVendorRatePn queryResult = session.createQuery(criteria).getSingleResult();
        return queryResult;
    }
    

    

    
    public SrVendorRateQm getSupplierRatingQm(BaseVendorRate baseVendorRate, 
            SpSupplierSearch spSupplierSearch) {



        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SrVendorRateQm> criteria = builder.createQuery(SrVendorRateQm.class);
        Root<SrVendorRateQm> root = criteria.from(SrVendorRateQm.class);
        List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("ratingType"), spSupplierSearch.getCalcType().getValue()));
        predicates.add(builder.equal(root.get("VNumber"), baseVendorRate.getVNumber()));

        if (!StringHelper.isNullorEmpty(baseVendorRate.getSiteCode())) {
            predicates.add(builder.equal(root.get("siteCode"), baseVendorRate.getSiteCode()));
        }
        else {
            Predicate predicateSiteIsNuLL = builder.isNull(root.get("siteCode"));
            Predicate predicateSiteEQ = builder.equal(root.get("siteCode"), "");
            predicates.add(builder.or(predicateSiteIsNuLL, predicateSiteEQ));
        }
        if (!StringHelper.isNullorEmpty(spSupplierSearch.getPartNumber())) {
            predicates.add(builder.equal(root.get("partNumber"), spSupplierSearch.getPartNumber()));
        }
        if (!StringHelper.isNullorEmpty(spSupplierSearch.getCommodity())) {
            predicates.add(builder.equal(root.get("commRef"), spSupplierSearch.getCommodity()));
        }

        predicates.add(builder.equal(root.get("RMnt"), baseVendorRate.getRMnt()));
        predicates.add(builder.equal(root.get("RYr"), baseVendorRate.getRYr()));
        predicates.add(builder.equal(root.get("businessUnit"), baseVendorRate.getBusinessUnit()));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SrVendorRateQm> queryResults = session.createQuery(criteria).getResultList();
        if(!isNull(queryResults) && queryResults.size() > 0) {
            return queryResults.get(0);
        } else {
            return null;
        }
    }
    

    
    public void saveVendorRating(SpSupplierSearch spSupplierSearch, 
            SpRatingResult spRatingResult) throws Exception {

        boolean srVendorRateExist = spSupplierSearch.isRatingExists();
        boolean srVendorRateQmExist = false;
        boolean srVendorRateActivityExist = false;

        updateVendorRate(spSupplierSearch, spRatingResult, srVendorRateExist, srVendorRateQmExist, srVendorRateActivityExist);

    }
    
    public long insertVendorRate(SpSupplierSearch spSupplierSearch, 
            SpRatingResult spRatingResult, boolean srVendorRateExist, boolean srVendorRateQmExist, boolean srVendorRateActivityExist) throws Exception {

        BaseVendorRate baseVendorRate = spRatingResult.getBaseVendorRate();
        SrVendorRateActivity srVendorRateActivity = spRatingResult.getSrVendorRateActivity();
        SrVendorRateQm srVendorRateQm = spRatingResult.getSrVendorRateQm();
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        long rateFk = 0L;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            switch (spSupplierSearch.getCalcType()) {
                case PART_NUMBER:
                    if(!srVendorRateExist) {
                        SrVendorRatePn vrPn = new SrVendorRatePn();
                        BeanUtils.copyProperties(baseVendorRate, vrPn);
                        vrPn.setPartNumber(spSupplierSearch.getPartNumber());
                        session.save(vrPn);
                        rateFk = vrPn.getSrVendorRatePnPk();
                    } else {
                        //At this point we already have ratings saved
                        SrVendorRatePn vrPn = getSrVendorRatePn(baseVendorRate, spSupplierSearch.getPartNumber());
                        if(vrPn != null) {
                            rateFk = vrPn.getSrVendorRatePnPk();
                        }
                    }
                    break;
                case COMMODITY:
                    if(!srVendorRateExist) {
                        SrVendorRateCc vrCc = new SrVendorRateCc();
                        BeanUtils.copyProperties(baseVendorRate, vrCc);
                        vrCc.setCommRef(spSupplierSearch.getCommodity());
                        session.save(vrCc);
                        rateFk = vrCc.getSrVendorRateCcPk();
                    } else {
                        //At this point we already have ratings saved
                        SrVendorRateCc vrCc = getSrVendorRateCc(baseVendorRate, spSupplierSearch.getCommodity());
                        if(vrCc != null) {
                            rateFk = vrCc.getSrVendorRateCcPk();
                        }
                    }
                    break;
                default :   //SUPPLIER
                    //TODO:
                    if(!srVendorRateExist) {
                        SrVendorRate vr = new SrVendorRate();
                        BeanUtils.copyProperties(baseVendorRate, vr);
                        session.save(vr);
                        rateFk = vr.getSrVendorRatePk();
                        long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(session, vr.getVNumber(), vr.getBusinessUnit());
                        SrVendorRateHist hist = makeHistoryObjectForSrVendorRate(vr, latestSupplierRevision);
                        session.save(hist);
                    } else {
                        //At this point we already have ratings saved
                        SrVendorRate vr = getSrVendorRate(baseVendorRate);
                        if(vr != null) {
                            rateFk = vr.getSrVendorRatePk();
                        }
                    }
                    break;
            }

            if(!srVendorRateActivityExist) {
                srVendorRateActivity.setRateFk(rateFk);
                session.save(srVendorRateActivity);
            }
            if(!srVendorRateQmExist) {
                srVendorRateQm.setRateFk(rateFk);
                session.save(srVendorRateQm);
            }

            tx.commit();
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
    
    public void updateVendorRate(SpSupplierSearch spSupplierSearch, 
            SpRatingResult spRatingResult, boolean srVendorRateExist, boolean srVendorRateQmExist, boolean srVendorRateActivityExist) throws Exception {

        if (spSupplierSearch.isRatingExists()) {
            BaseVendorRate baseVendorRate = spRatingResult.getBaseVendorRate();
            SrVendorRateActivity srVendorRateActivity = spRatingResult.getSrVendorRateActivity();
            SrVendorRateQm srVendorRateQm = spRatingResult.getSrVendorRateQm();

            srVendorRateExist = updateSrVendorRate(spSupplierSearch, baseVendorRate) > 0;
            srVendorRateActivityExist = updateSrVendorRateActivity(spSupplierSearch, srVendorRateActivity) > 0;
            srVendorRateQmExist = updateSrVendorRateQm(spSupplierSearch, srVendorRateQm) > 0;
            if (srVendorRateExist && SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER.equals(spSupplierSearch.getCalcType())) {
                insertVendorRateHist(baseVendorRate);
            }
        }

        if(!srVendorRateExist || !srVendorRateQmExist || !srVendorRateActivityExist) {
            insertVendorRate(spSupplierSearch, spRatingResult, srVendorRateExist, srVendorRateQmExist, srVendorRateActivityExist);
        }
    }
    
    public int updateSrVendorRate(SpSupplierSearch spSupplierSearch,
            BaseVendorRate baseVendorRate) throws Exception {
            
        String tableName;
        switch (spSupplierSearch.getCalcType()) {
            case PART_NUMBER:
                tableName = "SR_VENDOR_RATE_PN";
                break;
            case COMMODITY:
                tableName = "SR_VENDOR_RATE_CC";
                break;
            default :   //SUPPLIER
                tableName = "SR_VENDOR_RATE";
                break;
        }

        StringBuilder sql = new StringBuilder(2048);

        sql.append(String.format("update %s ", tableName));
        sql.append("set ");
        sql.append("  QTY_ACC = :qtyAcc,");
        sql.append("  QTY_REJ = :qtyRej,");
        sql.append("  QTY_PERCENT_ACC = :qtyPercentAcc,");
        sql.append("  LOT_ACC = :lotAcc, ");
        sql.append("  LOT_REJ = :lotRej, ");
        sql.append("  LOT_PERCENT_ACC = :lotPercentAcc, ");
        sql.append("  RI_QUALITY = :riQuality, ");
        sql.append("  QTY_TOTAL = :qtyTotal,");
        sql.append("  QTY_EARLY = :qtyEarly, ");
        sql.append("  QTY_LATE = :qtyLate, ");
        sql.append("  LOT_TOTAL = :lotTotal, ");
        sql.append("  LOT_EARLY = :lotEarly, ");
        sql.append("  LOT_LATE = :lotLate, ");
        sql.append("  PERCENT_EARLY = :percentEarly, ");
        sql.append("  PERCENT_LATE = :percentLate, ");
        sql.append("  RI_DELIVERY = :riDelivery, ");
        sql.append("  CA_LATE_ACTION = :caLateAction, ");
        sql.append("  CA_LATE_RESPONSE = :caLateResponse, ");
        sql.append("  CA_TOTAL = :caTotal, ");
        sql.append("  CA_PENALTY = :caPenalty, ");
        sql.append("  CA_RATE = :caRate, ");
        sql.append("  Q_OVERALL = :qOverall, ");
        sql.append("  Q_3_MONTH = :q3Month, ");
        sql.append("  Q_6_MONTH = :q6Month, ");
        sql.append("  Q_12_MONTH = :q12Month, ");
        sql.append("  OVERALL = :overall, ");
        sql.append("  O_3_MONTH = :o3Month, ");
        sql.append("  O_6_MONTH = :o6Month, ");
        sql.append("  O_12_MONTH = :o12Month ");
        sql.append("where (BUSINESS_UNIT = :businessUnit) ");
        sql.append("  and (V_NUMBER = :supplier) ");
        if (!StringHelper.isNullorEmpty(baseVendorRate.getSiteCode())) {
            sql.append("  and (SITE_CODE = :siteCode) ");
        }
        else {
            sql.append("  and (SITE_CODE is null or SITE_CODE = '') ");
        }
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType())) {
            sql.append("  and (PART_NUMBER = :partNumber) ");
        }
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType())) {
            sql.append("  and (COMM_REF = :commRef) ");
        }
        sql.append("  and (R_MNT = :ratingMonth) ");
        sql.append("  and (R_YR = :ratingYear) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", baseVendorRate.getBusinessUnit());
        query.setParameter("supplier", baseVendorRate.getVNumber());
        if (!StringHelper.isNullorEmpty(baseVendorRate.getSiteCode())) {
            query.setParameter("siteCode", baseVendorRate.getSiteCode());
        }
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType())) {
            query.setParameter("partNumber", spSupplierSearch.getPartNumber());
        }
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType())) {
            query.setParameter("commRef", spSupplierSearch.getCommodity());
        }
        query.setParameter("ratingMonth", baseVendorRate.getRMnt());
        query.setParameter("ratingYear", baseVendorRate.getRYr());
        query.setParameter("qtyAcc", baseVendorRate.getQtyAcc());
        query.setParameter("qtyRej", baseVendorRate.getQtyRej());
        query.setParameter("qtyPercentAcc", baseVendorRate.getQtyPercentAcc());
        query.setParameter("lotAcc", baseVendorRate.getLotAcc());
        query.setParameter("lotRej", baseVendorRate.getLotRej());
        query.setParameter("lotPercentAcc", baseVendorRate.getLotPercentAcc());
        query.setParameter("riQuality", baseVendorRate.getRiQuality());
        query.setParameter("qtyTotal", baseVendorRate.getQtyTotal());
        query.setParameter("qtyEarly", baseVendorRate.getQtyEarly());
        query.setParameter("qtyLate", baseVendorRate.getQtyLate());
        query.setParameter("lotTotal", baseVendorRate.getLotTotal());
        query.setParameter("lotEarly", baseVendorRate.getLotEarly());
        query.setParameter("lotLate", baseVendorRate.getLotLate());
        query.setParameter("percentEarly", baseVendorRate.getPercentEarly());
        query.setParameter("percentLate", baseVendorRate.getPercentLate());
        query.setParameter("riDelivery", baseVendorRate.getRiDelivery());
        query.setParameter("caLateAction", baseVendorRate.getCaLateAction());
        query.setParameter("caLateResponse", baseVendorRate.getCaLateResponse());
        query.setParameter("caTotal", baseVendorRate.getCaTotal());
        query.setParameter("caPenalty", baseVendorRate.getCaPenalty());
        query.setParameter("caRate", baseVendorRate.getCaRate());
        query.setParameter("qOverall", baseVendorRate.getQOverall());
        query.setParameter("q3Month", baseVendorRate.getQ3Month());
        query.setParameter("q6Month", baseVendorRate.getQ6Month());
        query.setParameter("q12Month", baseVendorRate.getQ12Month());
        query.setParameter("overall", baseVendorRate.getOverall());
        query.setParameter("o3Month", baseVendorRate.getO3Month());
        query.setParameter("o6Month", baseVendorRate.getO6Month());
        query.setParameter("o12Month", baseVendorRate.getO12Month());

        int rowCount = query.executeUpdate();
        return rowCount;
    }
    
    public int updateSrVendorRateActivity(SpSupplierSearch spSupplierSearch,
            SrVendorRateActivity vendorRateActivity) throws Exception {
            
        StringBuilder sql = new StringBuilder(2048);

        sql.append("update SR_VENDOR_RATE_ACTIVITY ");
        sql.append("set ");
        sql.append("  RI_ACTIVITY = :riActivity,");
        sql.append("  RI_QUALITY_ACTIVITY = :riQualityActivity,");
        sql.append("  PO_ACTIVITY = :poActivity,");
        sql.append("  NC_ACTIVITY = :ncActivity ");
        sql.append("where (BUSINESS_UNIT = :businessUnit) ");
        sql.append("  and (V_NUMBER = :supplier) ");
        if (!StringHelper.isNullorEmpty(vendorRateActivity.getSiteCode())) {
            sql.append("  and (SITE_CODE = :siteCode) ");
        }
        else {
            sql.append("  and (SITE_CODE is null or SITE_CODE = '') ");
        }
        sql.append("  and (RATING_TYPE = :ratingType) ");
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType())) {
            sql.append("  and (PART_NUMBER = :partNumber) ");
        }
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType())) {
            sql.append("  and (COMM_REF = :commRef) ");
        }
        sql.append("  and (R_MNT = :ratingMonth) ");
        sql.append("  and (R_YR = :ratingYear) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", vendorRateActivity.getBusinessUnit());
        query.setParameter("supplier", vendorRateActivity.getVNumber());
        if (!StringHelper.isNullorEmpty(vendorRateActivity.getSiteCode())) {
            query.setParameter("siteCode", vendorRateActivity.getSiteCode());
        }
        if (SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER.equals(spSupplierSearch.getCalcType())) {
            query.setParameter("ratingType", "S");
        }
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType())) {
            query.setParameter("partNumber", spSupplierSearch.getPartNumber());
            query.setParameter("ratingType", "P");
        }
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType())) {
            query.setParameter("commRef", spSupplierSearch.getCommodity());
            query.setParameter("ratingType", "C");
        }
        query.setParameter("ratingMonth", vendorRateActivity.getRMnt());
        query.setParameter("ratingYear", vendorRateActivity.getRYr());
        query.setParameter("riActivity", vendorRateActivity.getRiActivity());
        query.setParameter("riQualityActivity", vendorRateActivity.getRiQualityActivity());
        query.setParameter("poActivity", vendorRateActivity.getPoActivity());
        query.setParameter("ncActivity", vendorRateActivity.getNcActivity());

        int rowCount = query.executeUpdate();
        return rowCount;
    }
    
    public int updateSrVendorRateQm(SpSupplierSearch spSupplierSearch,
            SrVendorRateQm vendorRateQm) throws Exception {
            
        StringBuilder sql = new StringBuilder(2048);

        sql.append("update SR_VENDOR_RATE_QM ");
        sql.append("set ");
        sql.append("  PO_QTY_RECEIVED = :poQtyReceived,");
        sql.append("  PO_QTY_ORDERED = :poQtyOrdered,");
        sql.append("  PO_QTY_OUTSTANDING = :poQtyOutstanding,");
        sql.append("  PO_QTY_EARLY = :poQtyEarly,");
        sql.append("  PO_QTY_LATE = :poQtyLate,");
        sql.append("  PO_PERCENT_OUTSTANDING = :poPercentOutstanding,");
        sql.append("  PO_PERCENT_EARLY = :poPercentEarly,");
        sql.append("  PO_PERCENT_LATE = :poPercentLate,");
        sql.append("  PO_DELIVERY = :poDelivery, ");
        sql.append("  NC_OVERALL_LOTS = :ncOverallLots,");
        sql.append("  NC_OVERALL_PIECES = :ncOverallPieces,");
        sql.append("  NC_OVERALL = :ncOverall,");
        sql.append("  NC_OVERALL_FINAL = :ncOverallFinal,");
        sql.append("  TOTAL_RECEIVING_QTY = :totalReceivingQty,");
        sql.append("  TOTAL_DEFECT_QTY = :totalDefectQty,");
        sql.append("  TOTAL_OPPORTUNITY_COUNT = :totalOpportunityCount,");
        sql.append("  DPMO = :dpmo,");
        sql.append("  YIELD_PERCENT = :yieldPercent,");
        sql.append("  QMI_OVERALL = :qmiOverall,");
        sql.append("  CA_TASK_PLAN_LATE_ACTION = :caTaskPlanLateAction,");
        sql.append("  DELIVERY_1_MONTH = :delivery1Month,");
        sql.append("  DELIVERY_3_MONTH = :delivery3Month,");
        sql.append("  DELIVERY_6_MONTH = :delivery6Month,");
        sql.append("  DELIVERY_12_MONTH = :delivery12Month ");
        sql.append("where (BUSINESS_UNIT = :businessUnit) ");
        sql.append("  and (V_NUMBER = :supplier) ");
        if (!StringHelper.isNullorEmpty(vendorRateQm.getSiteCode())) {
            sql.append("  and (SITE_CODE = :siteCode) ");
        }
        else {
            sql.append("  and (SITE_CODE is null or SITE_CODE = '') ");
        }
        sql.append("  and (RATING_TYPE = :ratingType) ");
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType())) {
            sql.append("  and (PART_NUMBER = :partNumber) ");
        }
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType())) {
            sql.append("  and (COMM_REF = :commRef) ");
        }
        sql.append("  and (R_MNT = :ratingMonth) ");
        sql.append("  and (R_YR = :ratingYear) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", vendorRateQm.getBusinessUnit());
        query.setParameter("supplier", vendorRateQm.getVNumber());
        if (!StringHelper.isNullorEmpty(vendorRateQm.getSiteCode())) {
            query.setParameter("siteCode", vendorRateQm.getSiteCode());
        }
        if (SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER.equals(spSupplierSearch.getCalcType())) {
            query.setParameter("ratingType", "S");
        }
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.PART_NUMBER.equals(spSupplierSearch.getCalcType())) {
            query.setParameter("partNumber", spSupplierSearch.getPartNumber());
            query.setParameter("ratingType", "P");
        }
        if (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.COMMODITY.equals(spSupplierSearch.getCalcType())) {
            query.setParameter("commRef", spSupplierSearch.getCommodity());
            query.setParameter("ratingType", "C");
        }
        query.setParameter("ratingMonth", vendorRateQm.getRMnt());
        query.setParameter("ratingYear", vendorRateQm.getRYr());
        query.setParameter("poQtyReceived", (vendorRateQm.getPoQtyReceived() != null) ? vendorRateQm.getPoQtyReceived(): 0);
        query.setParameter("poQtyOrdered", (vendorRateQm.getPoQtyOrdered() != null) ? vendorRateQm.getPoQtyOrdered(): 0);
        query.setParameter("poQtyOutstanding", (vendorRateQm.getPoQtyOutstanding() != null) ? vendorRateQm.getPoQtyOutstanding(): 0);
        query.setParameter("poQtyEarly", (vendorRateQm.getPoQtyEarly() != null) ? vendorRateQm.getPoQtyEarly(): 0);
        query.setParameter("poQtyLate", (vendorRateQm.getPoQtyLate() != null) ? vendorRateQm.getPoQtyLate(): 0);
        query.setParameter("poPercentOutstanding", (vendorRateQm.getPoPercentOutstanding() != null) ? vendorRateQm.getPoPercentOutstanding(): 0);
        query.setParameter("poPercentEarly", (vendorRateQm.getPoPercentEarly() != null) ? vendorRateQm.getPoPercentEarly(): 0);
        query.setParameter("poPercentLate", (vendorRateQm.getPoPercentLate() != null) ? vendorRateQm.getPoPercentLate(): 0);
        query.setParameter("poDelivery", (vendorRateQm.getPoDelivery() != null) ? vendorRateQm.getPoDelivery(): 0);
        query.setParameter("ncOverallLots", (vendorRateQm.getNcOverallLots() != null) ? vendorRateQm.getNcOverallLots(): 0);
        query.setParameter("ncOverallPieces", (vendorRateQm.getNcOverallPieces() != null) ? vendorRateQm.getNcOverallPieces(): 0);
        query.setParameter("ncOverall", (vendorRateQm.getNcOverall() != null) ? vendorRateQm.getNcOverall(): 0);
        query.setParameter("ncOverallFinal", (vendorRateQm.getNcOverallFinal() != null) ? vendorRateQm.getNcOverallFinal(): 0);
        query.setParameter("totalReceivingQty", (vendorRateQm.getTotalReceivingQty() != null) ? vendorRateQm.getTotalReceivingQty(): 0);
        query.setParameter("totalDefectQty", (vendorRateQm.getTotalDefectQty() != null) ? vendorRateQm.getTotalDefectQty(): 0);
        query.setParameter("totalOpportunityCount", (vendorRateQm.getTotalOpportunityCount() != null) ? vendorRateQm.getTotalOpportunityCount(): 0);
        query.setParameter("dpmo", (vendorRateQm.getDpmo() != null) ? vendorRateQm.getDpmo(): 0);
        query.setParameter("yieldPercent", (vendorRateQm.getYieldPercent() != null) ? vendorRateQm.getYieldPercent(): 0);
        query.setParameter("qmiOverall", (vendorRateQm.getQmiOverall() != null) ? vendorRateQm.getQmiOverall(): 0);
        query.setParameter("caTaskPlanLateAction", (vendorRateQm.getCaTaskPlanLateAction() != null) ? vendorRateQm.getCaTaskPlanLateAction(): 0);
        query.setParameter("delivery1Month", (vendorRateQm.getDelivery1Month() != null) ? vendorRateQm.getDelivery1Month(): 0);
        query.setParameter("delivery3Month", (vendorRateQm.getDelivery3Month() != null) ? vendorRateQm.getDelivery3Month(): 0);
        query.setParameter("delivery6Month", (vendorRateQm.getDelivery6Month() != null) ? vendorRateQm.getDelivery6Month(): 0);
        query.setParameter("delivery12Month", (vendorRateQm.getDelivery12Month() != null) ? vendorRateQm.getDelivery12Month(): 0);

        int rowCount = query.executeUpdate();
        return rowCount;
    }
    
    public void saveSrVendorRateQic(SrVendorRateQic srVendorRateQic) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.save(srVendorRateQic);
            tx.commit();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();

            }
            throw e;
        } finally {
            session.close();
            session = null;
        }
    }
    
    
    /* for RECEIVE or PO only */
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

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Long> criteria = builder.createQuery(Long.class);
        Root<SrVendorRateActivity> root = criteria.from(SrVendorRateActivity.class);
        List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("ratingType"), calcType.getValue()));
        predicates.add(builder.equal(root.get("VNumber"), supplier));
        
        if (bySiteCode) {
            if (StringHelper.isNullorEmpty(siteCode)) {
                Predicate predicateSiteIsNuLL = builder.isNull(root.get("siteCode"));
                Predicate predicateSiteEQ = builder.equal(root.get("siteCode"), "");
                predicates.add(builder.or(predicateSiteIsNuLL, predicateSiteEQ));
            } 
            else {
                predicates.add(builder.equal(root.get("siteCode"), siteCode));
            }
        }
        
        switch (calcType) {
            /* vendor is by default, so not used here */
            case PART_NUMBER:
                predicates.add(builder.equal(root.get("partNumber"), partNumber));
                break;
            case COMMODITY:
                predicates.add(builder.equal(root.get("commRef"), commodity));
                break;
            default:
                break;
        }

        long sYear = Long.valueOf(startYear); 
        long sMonth = Long.valueOf(startMonth); 
        long eYear = Long.valueOf(endYear); 
        long eMonth = Long.valueOf(endMonth); 
        //e.g. startYear = 2017, startMonth = 1; endYear = 2015, endMonth = 12
        if (sYear == eYear) {
            //and (R_YR = startYear and R_MNT <= startMonth) and (R_YR = endYear and R_MNT >= endMonth)
            predicates.add(builder.equal(root.get("RYr"), sYear));
            predicates.add(builder.lessThanOrEqualTo(root.get("RMnt"), sMonth));
            predicates.add(builder.equal(root.get("RYr"), eYear));
            predicates.add(builder.greaterThanOrEqualTo(root.get("RMnt"), eMonth));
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
            predicates.add(
                    builder.or(
                            builder.and(builder.equal(root.get("RYr"), sYear), builder.lessThanOrEqualTo(root.get("RMnt"), sMonth)),
                            builder.and(builder.lessThanOrEqualTo(root.get("RYr"), sYear-1), builder.greaterThanOrEqualTo(root.get("RYr"), eYear)),
                            builder.and(builder.equal(root.get("RYr"), eYear), builder.greaterThanOrEqualTo(root.get("RMnt"), eMonth))
                    ));
        }
        
        String activityField = "";
        if (activityType.equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE)) {
            activityField = "riActivity";
        }
        else if (activityType.equals(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.PO)) {
            activityField = "poActivity";
        }
        if ("A".equals(calcByActiveOrCalendar)) {
            predicates.add(builder.equal(root.get(activityField), activityType.getValue()));
        }
        else {
            List<String> activityList = new ArrayList<>();
            activityList.add(EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE.getValue());
            activityList.add(activityType.getValue());  //R or P
            predicates.add(builder.in(root.get(activityField)).value(activityList));
        }

        criteria.select(builder.count(root)).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        TypedQuery<Long> rowCount = session.createQuery(criteria);
        return (!(rowCount.getSingleResult() > 0L));
    }
    
//    public void saveSrVendorRateQm(SrVendorRateQm srVendorRateQm) throws Exception {
//        Transaction tx = null;
//        Session session = sessionFactory.openSession();
//        try {
//            tx = session.beginTransaction();
//            tx.setTimeout(1000);
//
//            session.save(srVendorRateQm);
//            tx.commit();
//            session.close();
//            
//        } catch (Exception e) {
//            if (tx != null) {
//                tx.rollback();
//            }
//            session.close();
//            throw e;
//        }      
//    } 
//    
//    public void saveSrVendorRateActivity(SrVendorRateActivity srVendorRateActivity) throws Exception {
//        Transaction tx = null;
//        Session session = sessionFactory.openSession();
//        try {
//            tx = session.beginTransaction();
//            tx.setTimeout(1000);
//
//            session.save(srVendorRateActivity);
//            tx.commit();
//            session.close();
//            
//        } catch (Exception e) {
//            if (tx != null) {
//                tx.rollback();
//            }
//            session.close();
//            throw e;
//        }      
//    } 
    
//    public void updateSrVendorRateQic(SpSupplierSearch spSupplierSearch, 
//            SrVendorRateQic vendorRateQic) throws Exception {
//            
//        StringBuilder sql = new StringBuilder(2048);
//
//        sql.append("update SR_VENDOR_RATE_QIC ");
//        sql.append("set ");
//        sql.append("  QIC_WEIGHT = :qicWeight,");
//        sql.append("  QIC_RANK = :qicRank,");
//        sql.append("  QIC_SCORE = :qicScore ");
//        sql.append("where ");
//        sql.append("  BUSINESS_UNIT = :businessUnit ");
//        sql.append("  and SUPPLIER_NUMBER = :supplier ");
//        
//        /** @TODO Once SITE_CODE is added in SR_VENDOR_RATE_QIC, uncomment this code */ 
////        if (!StringHelper.isNullorEmpty(vendorRateQic.getSiteCode())) {
////            sql.append("  and SITE_CODE = :siteCode ");
////        }
//
//        sql.append("  and QIC_CODE = :qicCode ");
//        sql.append("  and R_MNT = :ratingMonth ");
//        sql.append("  and R_YR = :ratingYear");
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery query = session.createNativeQuery(sql.toString());
//        query.setParameter("businessUnit", vendorRateQic.getBusinessUnit());
//        query.setParameter("supplier", vendorRateQic.getSupplierNumber());
//
//        /** @TODO Once SITE_CODE is added in SR_VENDOR_RATE_QIC, uncomment this code */ 
////        if (!StringHelper.isNullorEmpty(vendorRateQic.getSiteCode())) {
////            query.setParameter("siteCode", vendorRateQic.getSiteCode());
////        }
//
//        query.setParameter("qicCode", vendorRateQic.getQicCode());
//        query.setParameter("ratingMonth", vendorRateQic.getRatingMonth());
//        query.setParameter("ratingYear", vendorRateQic.getRatingYear());
//        query.setParameter("qicWeight", vendorRateQic.getQicWeight());
//        query.setParameter("qicRank", vendorRateQic.getQicRank());
//        query.setParameter("qicScore", vendorRateQic.getQicScore());
//
//        query.executeUpdate();
//    }
    
    public SprIdentification getSprIdentificationRecord(long sprsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        SprIdentification chRecord = this.getSprIdentificationRecord(session, sprsn, businessUnit);
        return chRecord;
    }
    
    public SprIdentification getSprIdentificationRecord(Session session, long sprsn, String businessUnit) {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SprIdentification> criteria = builder.createQuery(SprIdentification.class);
        Root<SprIdentification> root = criteria.from(SprIdentification.class);
        criteria.select(root).where(
                builder.equal(root.get("sprsn"), sprsn),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        SprIdentification chRecord = session.createQuery(criteria).uniqueResult();
        return chRecord;
    }

    private SrVendorRateHist makeHistoryObjectForSrVendorRate(SrVendorRate srVendorRate, long supplierRevision) {
        SrVendorRateHist hist = new SrVendorRateHist();
        BeanUtils.copyProperties(srVendorRate, hist);
        hist.setSupplierRevision(supplierRevision);
        hist.setSrVendorRateHistPk(0);
        hist.setRStatus("A");
        return hist;
    }

    public void insertVendorRateHist(BaseVendorRate baseVendorRate) {
        SrVendorRate srVendorRate = getSrVendorRate(baseVendorRate);
        long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(srVendorRate.getVNumber(), srVendorRate.getBusinessUnit());
        SrVendorRateHist hist = makeHistoryObjectForSrVendorRate(srVendorRate, latestSupplierRevision);
        saveOrUpdate(hist);
    }
}
