// LINT_TAG 6EE577F7B3789619D0FD45C2084B15A93B7C7AE8042D9D90F00888D5C6C862DE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.GtCommCrit;
import com.tiptech.tipqadatamodel.domain.GtCommCritHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtCalResultInfoObj;
import com.tiptech.tipqadatamodel.dto.GtCommCritRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import static org.springframework.beans.BeanUtils.copyProperties;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtCommCritDAO")
@Transactional
public class GtCommCritDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(GtCommCritDAO.class);	
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtCommCrit> getCommonCalibration(List<String> businessUnits, GtCommCritRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCrit.class);

        if (req.getCritSn() != 0) {
            cr.add(Restrictions.like("critSn", req.getCritSn()));
        }

        if (!StringHelper.isNullorEmpty(req.getCritCode())) {
            if (req.getCritCode().contains("%") || req.getCritCode().contains("_")) {
                cr.add(Restrictions.like("critCode", req.getCritCode()));
            } else {
                cr.add(Restrictions.eq("critCode", req.getCritCode()));
            }
        }

        if (req.getCritRev() != 0) {
            cr.add(Restrictions.like("critRev", req.getCritRev()));
        }

        if (!StringHelper.isNullorEmpty(req.getCritDesc())) {
            if (req.getCritDesc().contains("%") || req.getCritDesc().contains("_")) {
                cr.add(Restrictions.like("critDesc", req.getCritDesc()));
            } else {
                cr.add(Restrictions.eq("critDesc", req.getCritDesc()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getMeasurementReq())) {
            if (req.getMeasurementReq().contains("%") || req.getMeasurementReq().contains("_")) {
                cr.add(Restrictions.like("measurementReq", req.getMeasurementReq()));
            } else {
                cr.add(Restrictions.eq("measurementReq", req.getMeasurementReq()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAlwNumValues())) {
            if (req.getAlwNumValues().contains("%") || req.getAlwNumValues().contains("_")) {
                cr.add(Restrictions.like("alwNumValues", req.getAlwNumValues()));
            } else {
                cr.add(Restrictions.eq("alwNumValues", req.getAlwNumValues()));
            }
        }

        if (req.getCritDate() != null) {
            cr.add(Restrictions.like("CritDate", req.getCritDate()));
        }
        if (!StringHelper.isNullorEmpty(req.getWhoModified())) {
            if (req.getWhoModified().contains("%") || req.getWhoModified().contains("_")) {
                cr.add(Restrictions.like("whoModified", req.getWhoModified()));
            } else {
                cr.add(Restrictions.eq("whoModified", req.getWhoModified()));
            }
        }

        if (req.getSpecMin() != null) {
            cr.add(Restrictions.like("specMin", req.getSpecMin()));
        }

        if (req.getSpecMax() != null) {
            cr.add(Restrictions.like("specMax", req.getSpecMax()));
        }

        if (req.getTarget() != null) {
            cr.add(Restrictions.like("target", req.getTarget()));
        }

        if (!StringHelper.isNullorEmpty(req.getNewArticle())) {
            if (req.getNewArticle().contains("%") || req.getNewArticle().contains("_")) {
                cr.add(Restrictions.like("newArticle", req.getNewArticle()));
            } else {
                cr.add(Restrictions.eq("newArticle", req.getNewArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCalArticle())) {
            if (req.getCalArticle().contains("%") || req.getCalArticle().contains("_")) {
                cr.add(Restrictions.like("calArticle", req.getCalArticle()));
            } else {
                cr.add(Restrictions.eq("calArticle", req.getCalArticle()));
            }
        }

        if (req.getInstMtsn() != null) {
            cr.add(Restrictions.like("instMtsn", req.getInstMtsn()));
        }

        if (!StringHelper.isNullorEmpty(req.getSkillLevel())) {
            if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                cr.add(Restrictions.like("skillLevel", req.getSkillLevel()));
            } else {
                cr.add(Restrictions.eq("skillLevel", req.getSkillLevel()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getClassification())) {
            if (req.getClassification().contains("%") || req.getClassification().contains("_")) {
                cr.add(Restrictions.like("classification", req.getClassification()));
            } else {
                cr.add(Restrictions.eq("classification", req.getClassification()));
            }
        }

        if (req.getAttachmentGrp() != 0) {
            cr.add(Restrictions.like("attachmentGrp", req.getAttachmentGrp()));
        }

        if (!StringHelper.isNullorEmpty(req.getPassFailRequired())) {
            if (req.getPassFailRequired().contains("%") || req.getPassFailRequired().contains("_")) {
                cr.add(Restrictions.like("passFailRequired", req.getPassFailRequired()));
            } else {
                cr.add(Restrictions.eq("passFailRequired", req.getPassFailRequired()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getUnits2())) {
            if (req.getUnits2().contains("%") || req.getUnits2().contains("_")) {
                cr.add(Restrictions.like("units2", req.getUnits2()));
            } else {
                cr.add(Restrictions.eq("units2", req.getUnits2()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmNewArticle())) {
            if (req.getAppliesToPmNewArticle().contains("%") || req.getAppliesToPmNewArticle().contains("_")) {
                cr.add(Restrictions.like("appliesToPmNewArticle", req.getAppliesToPmNewArticle()));
            } else {
                cr.add(Restrictions.eq("appliesToPmNewArticle", req.getAppliesToPmNewArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmMonthly())) {
            if (req.getAppliesToPmMonthly().contains("%") || req.getAppliesToPmMonthly().contains("_")) {
                cr.add(Restrictions.like("appliesToPmMonthly", req.getAppliesToPmMonthly()));
            } else {
                cr.add(Restrictions.eq("appliesToPmMonthly", req.getAppliesToPmMonthly()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmQuarterly())) {
            if (req.getAppliesToPmQuarterly().contains("%") || req.getAppliesToPmQuarterly().contains("_")) {
                cr.add(Restrictions.like("appliesToPmQuarterly", req.getAppliesToPmQuarterly()));
            } else {
                cr.add(Restrictions.eq("appliesToPmQuarterly", req.getAppliesToPmQuarterly()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmSemiAnnual())) {
            if (req.getAppliesToPmSemiAnnual().contains("%") || req.getAppliesToPmSemiAnnual().contains("_")) {
                cr.add(Restrictions.like("appliesToPmSemiAnnual", req.getAppliesToPmSemiAnnual()));
            } else {
                cr.add(Restrictions.eq("appliesToPmSemiAnnual", req.getAppliesToPmSemiAnnual()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmAnnual())) {
            if (req.getAppliesToPmAnnual().contains("%") || req.getAppliesToPmAnnual().contains("_")) {
                cr.add(Restrictions.like("appliesToPmAnnual", req.getAppliesToPmAnnual()));
            } else {
                cr.add(Restrictions.eq("appliesToPmAnnual", req.getAppliesToPmAnnual()));
            }
        }

        if (req.getAttachmentGrpTemplate() != 0) {
            cr.add(Restrictions.like("attachmentGrpTemplate", req.getAttachmentGrpTemplate()));
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmWeekly())) {
            if (req.getAppliesToPmWeekly().contains("%") || req.getAppliesToPmWeekly().contains("_")) {
                cr.add(Restrictions.like("appliesToPmWeekly", req.getAppliesToPmWeekly()));
            } else {
                cr.add(Restrictions.eq("appliesToPmWeekly", req.getAppliesToPmWeekly()));
            }
        }

        if (req.getNegativeTolerance() != null) {
            cr.add(Restrictions.like("negativeTolerance", req.getNegativeTolerance()));
        }

        if (req.getBilateralTolerance() != null) {
            cr.add(Restrictions.like("bilateralTolerance", req.getBilateralTolerance()));
        }

        if (req.getPositiveTolerance() != null) {
            cr.add(Restrictions.like("positiveTolerance", req.getPositiveTolerance()));
        }

        if (!StringHelper.isNullorEmpty(req.getMeasurementType())) {
            if (req.getMeasurementType().contains("%") || req.getMeasurementType().contains("_")) {
                cr.add(Restrictions.like("measurementType", req.getMeasurementType()));
            } else {
                cr.add(Restrictions.eq("measurementType", req.getMeasurementType()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getToleranceType())) {
            if (req.getToleranceType().contains("%") || req.getToleranceType().contains("_")) {
                cr.add(Restrictions.like("toleranceType", req.getToleranceType()));
            } else {
                cr.add(Restrictions.eq("toleranceType", req.getToleranceType()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getPreloadQtyType())) {
            if (req.getPreloadQtyType().contains("%") || req.getPreloadQtyType().contains("_")) {
                cr.add(Restrictions.like("preloadQtyType", req.getPreloadQtyType()));
            } else {
                cr.add(Restrictions.eq("preloadQtyType", req.getPreloadQtyType()));
            }
        }

        if (req.getNumberRowsPerPiece() != null) {
            cr.add(Restrictions.like("numberRowsPerPiece", req.getNumberRowsPerPiece()));
        }

        if (req.getAttachmentGrpViewable() != 0) {
            cr.add(Restrictions.like("attachmentGrpViewable", req.getAttachmentGrpViewable()));
        }

        if (!StringHelper.isNullorEmpty(req.getGdtPrimary())) {
            if (req.getGdtPrimary().contains("%") || req.getGdtPrimary().contains("_")) {
                cr.add(Restrictions.like("gdtPrimary", req.getGdtPrimary()));
            } else {
                cr.add(Restrictions.eq("gdtPrimary", req.getGdtPrimary()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getGdtDescription())) {
            if (req.getGdtDescription().contains("%") || req.getGdtDescription().contains("_")) {
                cr.add(Restrictions.like("gdtDescription", req.getGdtDescription()));
            } else {
                cr.add(Restrictions.eq("gdtDescription", req.getGdtDescription()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getToolNumbersRequired())) {
            if (req.getToolNumbersRequired().contains("%") || req.getToolNumbersRequired().contains("_")) {
                cr.add(Restrictions.like("toolNumbersRequired", req.getToolNumbersRequired()));
            } else {
                cr.add(Restrictions.eq("toolNumbersRequired", req.getToolNumbersRequired()));
            }
        }

        if (req.getMinimumNumberToolsRequired() != null) {
            cr.add(Restrictions.like("minimumNumberToolsRequired", req.getMinimumNumberToolsRequired()));
        }

        if (!StringHelper.isNullorEmpty(req.getAllowAttributeSpecs())) {
            if (req.getAllowAttributeSpecs().contains("%") || req.getAllowAttributeSpecs().contains("_")) {
                cr.add(Restrictions.like("allowAttributeSpecs", req.getAllowAttributeSpecs()));
            } else {
                cr.add(Restrictions.eq("allowAttributeSpecs", req.getAllowAttributeSpecs()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmUses())) {
            if (req.getAppliesToPmUses().contains("%") || req.getAppliesToPmUses().contains("_")) {
                cr.add(Restrictions.like("appliesToPmUses", req.getAppliesToPmUses()));
            } else {
                cr.add(Restrictions.eq("appliesToPmUses", req.getAppliesToPmUses()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmIntervals())) {
            if (req.getAppliesToPmIntervals().contains("%") || req.getAppliesToPmIntervals().contains("_")) {
                cr.add(Restrictions.like("appliesToPmIntervals", req.getAppliesToPmIntervals()));
            } else {
                cr.add(Restrictions.eq("appliesToPmIntervals", req.getAppliesToPmIntervals()));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.addOrder(Order.desc("critRev"));
        cr.addOrder(Order.asc("critCode"));
        //cr.add(Restrictions.eq("RStatus", "A"));
        List<GtCommCrit> list = cr.list();
        return list;

    }

    public GtCommCritHist getCommonCalibration(List<String> businessUnitList, long critRev, String critCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCritHist.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("critRev", critRev));
        cr.add(Restrictions.eq("critCode", critCode));
        //snippet to get the latest revision from history table
        /*List<GtCommCritHist> gtCommCritHist = (List<GtCommCritHist>) cr.list();
        if (gtCommCritHist != null && !gtCommCritHist.isEmpty()) {
            return gtCommCritHist.get(0);
        } else {
            return null;

        }*/
        logger.log(Level.INFO, "29. About to check GtCommCritHist uniqueness");
        GtCommCritHist commCrit = (GtCommCritHist) cr.uniqueResult();
        logger.log(Level.INFO, "30. Finished checking GtCommCritHist uniqueness :\n"+commCrit);
        return commCrit;
    }
    
    public GtCommCritHist getCommonCalibrationHist(List<String> businessUnitList, String critCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCritHist.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("critCode", critCode));
        cr.addOrder(Order.desc("critRev"));
        cr.setMaxResults(1);
        logger.log(Level.INFO, "31. About to check GtCommCritHist uniqueness for BU list : "+Arrays.toString(businessUnitList.toArray()));
        GtCommCritHist commCrit = (GtCommCritHist) cr.uniqueResult();
        logger.log(Level.INFO, "32. Finished checking GtCommCritHist uniqueness :\n"+commCrit);
        return commCrit;
    }

    public GtCommCrit getCommonCalibration(String critCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCrit.class);
        cr.add(Restrictions.eq("critCode", critCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        logger.log(Level.INFO, "33. About to check GtCommCrit uniqueness for BU list : "+Arrays.toString(businessUnits.toArray()));
        GtCommCrit response = (GtCommCrit) cr.uniqueResult();
        logger.log(Level.INFO, "34. Finished checking GtCommCrit uniqueness :\n"+response);
        return response;
    }

    public void saveOrUpdateCommonCalibration(GtCommCrit gtCommCrit, boolean isNewRecord, List<GtCritRequiredTools> reqToolsList, long memoHistMtsn) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId zNextId = null;
        if (gtCommCrit.getCritSn()== 0) {
            zNextId = getNext("GT_CRITERIA", gtCommCrit.getBusinessUnit(), "CRIT_SN");
            gtCommCrit.setCritSn(zNextId.getNextId());
        }   
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                session.save(gtCommCrit);
            } else {
                session.update(gtCommCrit);
            }
            List<String> businessUnits = new ArrayList<>();
            businessUnits.add(gtCommCrit.getBusinessUnit());
            String[] excluded = {"gtCommCritPk"};
            GtCommCritHist gtCommCritHist = new GtCommCritHist();
            copyProperties(gtCommCrit, gtCommCritHist, excluded);
            gtCommCritHist.setInstMtsn(memoHistMtsn);
            session.save(gtCommCritHist);
            for(GtCritRequiredTools item: reqToolsList){
                item.setCritCode(gtCommCrit.getCritCode());
                item.setCritSn(gtCommCrit.getCritSn());
                item.setCritRev(gtCommCrit.getCritRev());
                item.setBusinessUnit(gtCommCrit.getBusinessUnit());
                session.save(item);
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
    }

    public void deleteCommonCalibration(GtCommCrit gtCommCrit) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(gtCommCrit);
            String[] excluded = {"gtCommCritPk",};
            GtCommCritHist gtCommCritHist = new GtCommCritHist();
            copyProperties(gtCommCrit, gtCommCritHist, excluded);
            gtCommCritHist.setCritRev(gtCommCrit.getCritRev() + 1);
            session.save(gtCommCritHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
        
    public GtCommCritHist getCommonCriteriaHist(String businessUnit, long critRev, long critSn) {
        Session session = sessionFactory.getCurrentSession();
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtCommCritHist> criteria = builder.createQuery(GtCommCritHist.class);
        Root<GtCommCritHist> root = criteria.from(GtCommCritHist.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("critSn"), critSn));
        predicates.add(builder.equal(root.get("critRev"), critRev));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<GtCommCritHist> critList = session.createQuery(criteria).getResultList();
        
        if(critList.isEmpty()) {
            return null;
    }
        return critList.get(0);
    }
    
    public GtCommCritHist getCommonCriteriaHist(List<String> buList, long critRev, long critSn) {
        Session session = sessionFactory.getCurrentSession();
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtCommCritHist> criteria = builder.createQuery(GtCommCritHist.class);
        Root<GtCommCritHist> root = criteria.from(GtCommCritHist.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("critSn"), critSn));
        predicates.add(builder.equal(root.get("critRev"), critRev));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<GtCommCritHist> critList = session.createQuery(criteria).getResultList();
        
        if(critList.isEmpty()) {
            return null;
        }
        return critList.get(0);
    }
    
    public List<GtCalResultInfoObj> getGtCalResultWithCommonCritInfo(List<String> businessUnits, long gtsn){
        StringBuilder sql = new StringBuilder(4096);
        List<GtCalResultInfoObj> response = new ArrayList<>();
        sql.append("select GT_CAL_RESULT.CRIT_CODE, GT_CAL_RESULT.CRIT_TYPE, GT_CAL_RESULT.CRIT_SN, GT_CAL_RESULT.BUSINESS_UNIT, GT_COMM_CRIT.MEASUREMENT_TYPE, GT_COMM_CRIT.PRELOAD_QTY_TYPE, GT_COMM_CRIT.NUMBER_ROWS_PER_PIECE "
                + "from GT_CAL_RESULT INNER JOIN GT_COMM_CRIT ON GT_CAL_RESULT.CRIT_CODE = GT_COMM_CRIT.CRIT_CODE \n" +
                "  and GT_CAL_RESULT.BUSINESS_UNIT = GT_COMM_CRIT.BUSINESS_UNIT\n" +
                "  WHERE GT_CAL_RESULT.GTSN = :gtsn and GT_CAL_RESULT.BUSINESS_UNIT IN (:businessUnits)  \n");


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("gtsn", gtsn);
        query.setParameterList("businessUnits", businessUnits);

        List<Object[]> queryResponse = query.list();
        for (Object item[] : queryResponse) {
            GtCalResultInfoObj asset = new GtCalResultInfoObj(item);
            response.add(asset);
        }
        return response;
    }

}
