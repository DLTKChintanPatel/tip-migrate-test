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
import com.tiptech.tipqadatamodel.domain.IpCommCritHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtCalResultInfoObj;
import com.tiptech.tipqadatamodel.dto.GtCommCritRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if (req.getCritSn() != 0) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "critSn",  req.getCritSn()));
        }

        if (!StringHelper.isNullorEmpty(req.getCritCode())) {
            if (req.getCritCode().contains("%") || req.getCritCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "critCode",  req.getCritCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "critCode",  req.getCritCode()));
            }
        }

        if (req.getCritRev() != 0) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "critRev",  req.getCritRev()));
        }

        if (!StringHelper.isNullorEmpty(req.getCritDesc())) {
            if (req.getCritDesc().contains("%") || req.getCritDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "critDesc",  req.getCritDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "critDesc",  req.getCritDesc()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getMeasurementReq())) {
            if (req.getMeasurementReq().contains("%") || req.getMeasurementReq().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "measurementReq",  req.getMeasurementReq()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "measurementReq",  req.getMeasurementReq()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAlwNumValues())) {
            if (req.getAlwNumValues().contains("%") || req.getAlwNumValues().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "alwNumValues",  req.getAlwNumValues()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "alwNumValues",  req.getAlwNumValues()));
            }
        }

        if (req.getCritDate() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "CritDate",  req.getCritDate()));
        }
        if (!StringHelper.isNullorEmpty(req.getWhoModified())) {
            if (req.getWhoModified().contains("%") || req.getWhoModified().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "whoModified",  req.getWhoModified()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "whoModified",  req.getWhoModified()));
            }
        }

        if (req.getSpecMin() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "specMin",  req.getSpecMin()));
        }

        if (req.getSpecMax() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "specMax",  req.getSpecMax()));
        }

        if (req.getTarget() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "target",  req.getTarget()));
        }

        if (!StringHelper.isNullorEmpty(req.getNewArticle())) {
            if (req.getNewArticle().contains("%") || req.getNewArticle().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "newArticle",  req.getNewArticle()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "newArticle",  req.getNewArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCalArticle())) {
            if (req.getCalArticle().contains("%") || req.getCalArticle().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calArticle",  req.getCalArticle()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calArticle",  req.getCalArticle()));
            }
        }

        if (req.getInstMtsn() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "instMtsn",  req.getInstMtsn()));
        }

        if (!StringHelper.isNullorEmpty(req.getSkillLevel())) {
            if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "skillLevel",  req.getSkillLevel()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "skillLevel",  req.getSkillLevel()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getClassification())) {
            if (req.getClassification().contains("%") || req.getClassification().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "classification",  req.getClassification()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "classification",  req.getClassification()));
            }
        }

        if (req.getAttachmentGrp() != 0) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "attachmentGrp",  req.getAttachmentGrp()));
        }

        if (!StringHelper.isNullorEmpty(req.getPassFailRequired())) {
            if (req.getPassFailRequired().contains("%") || req.getPassFailRequired().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "passFailRequired",  req.getPassFailRequired()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "passFailRequired",  req.getPassFailRequired()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getUnits2())) {
            if (req.getUnits2().contains("%") || req.getUnits2().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "units2",  req.getUnits2()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "units2",  req.getUnits2()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmNewArticle())) {
            if (req.getAppliesToPmNewArticle().contains("%") || req.getAppliesToPmNewArticle().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmNewArticle",  req.getAppliesToPmNewArticle()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmNewArticle",  req.getAppliesToPmNewArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmMonthly())) {
            if (req.getAppliesToPmMonthly().contains("%") || req.getAppliesToPmMonthly().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmMonthly",  req.getAppliesToPmMonthly()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmMonthly",  req.getAppliesToPmMonthly()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmQuarterly())) {
            if (req.getAppliesToPmQuarterly().contains("%") || req.getAppliesToPmQuarterly().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmQuarterly",  req.getAppliesToPmQuarterly()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmQuarterly",  req.getAppliesToPmQuarterly()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmSemiAnnual())) {
            if (req.getAppliesToPmSemiAnnual().contains("%") || req.getAppliesToPmSemiAnnual().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmSemiAnnual",  req.getAppliesToPmSemiAnnual()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmSemiAnnual",  req.getAppliesToPmSemiAnnual()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmAnnual())) {
            if (req.getAppliesToPmAnnual().contains("%") || req.getAppliesToPmAnnual().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmAnnual",  req.getAppliesToPmAnnual()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmAnnual",  req.getAppliesToPmAnnual()));
            }
        }

        if (req.getAttachmentGrpTemplate() != 0) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "attachmentGrpTemplate",  req.getAttachmentGrpTemplate()));
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmWeekly())) {
            if (req.getAppliesToPmWeekly().contains("%") || req.getAppliesToPmWeekly().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmWeekly",  req.getAppliesToPmWeekly()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmWeekly",  req.getAppliesToPmWeekly()));
            }
        }

        if (req.getNegativeTolerance() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "negativeTolerance",  req.getNegativeTolerance()));
        }

        if (req.getBilateralTolerance() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "bilateralTolerance",  req.getBilateralTolerance()));
        }

        if (req.getPositiveTolerance() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "positiveTolerance",  req.getPositiveTolerance()));
        }

        if (!StringHelper.isNullorEmpty(req.getMeasurementType())) {
            if (req.getMeasurementType().contains("%") || req.getMeasurementType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "measurementType",  req.getMeasurementType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "measurementType",  req.getMeasurementType()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getToleranceType())) {
            if (req.getToleranceType().contains("%") || req.getToleranceType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toleranceType",  req.getToleranceType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toleranceType",  req.getToleranceType()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getPreloadQtyType())) {
            if (req.getPreloadQtyType().contains("%") || req.getPreloadQtyType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "preloadQtyType",  req.getPreloadQtyType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "preloadQtyType",  req.getPreloadQtyType()));
            }
        }

        if (req.getNumberRowsPerPiece() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "numberRowsPerPiece",  req.getNumberRowsPerPiece()));
        }

        if (req.getAttachmentGrpViewable() != 0) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "attachmentGrpViewable",  req.getAttachmentGrpViewable()));
        }

        if (!StringHelper.isNullorEmpty(req.getGdtPrimary())) {
            if (req.getGdtPrimary().contains("%") || req.getGdtPrimary().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gdtPrimary",  req.getGdtPrimary()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gdtPrimary",  req.getGdtPrimary()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getGdtDescription())) {
            if (req.getGdtDescription().contains("%") || req.getGdtDescription().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gdtDescription",  req.getGdtDescription()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gdtDescription",  req.getGdtDescription()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getToolNumbersRequired())) {
            if (req.getToolNumbersRequired().contains("%") || req.getToolNumbersRequired().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNumbersRequired",  req.getToolNumbersRequired()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNumbersRequired",  req.getToolNumbersRequired()));
            }
        }

        if (req.getMinimumNumberToolsRequired() != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "minimumNumberToolsRequired",  req.getMinimumNumberToolsRequired()));
        }

        if (!StringHelper.isNullorEmpty(req.getAllowAttributeSpecs())) {
            if (req.getAllowAttributeSpecs().contains("%") || req.getAllowAttributeSpecs().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "allowAttributeSpecs",  req.getAllowAttributeSpecs()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "allowAttributeSpecs",  req.getAllowAttributeSpecs()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmUses())) {
            if (req.getAppliesToPmUses().contains("%") || req.getAppliesToPmUses().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmUses",  req.getAppliesToPmUses()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmUses",  req.getAppliesToPmUses()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmIntervals())) {
            if (req.getAppliesToPmIntervals().contains("%") || req.getAppliesToPmIntervals().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmIntervals",  req.getAppliesToPmIntervals()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmIntervals",  req.getAppliesToPmIntervals()));
            }
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit",  businessUnits));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "critRev"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "critCode"));
        //cr.add(Restrictions.eq("RStatus", "A"));
        List<GtCommCrit> list = queryList(GtCommCrit.class, conditions, orders);
        return list;

    }

    public GtCommCritHist getCommonCalibration(List<String> businessUnitList, long critRev, String critCode) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        //snippet to get the latest revision from history table
        /*List<GtCommCritHist> gtCommCritHist = (List<GtCommCritHist>) cr.list();
        if (gtCommCritHist != null && !gtCommCritHist.isEmpty()) {
            return gtCommCritHist.get(0);
        } else {
            return null;

        }*/
        logger.log(Level.INFO, "29. About to check GtCommCritHist uniqueness");
        GtCommCritHist commCrit = querySingle(GtCommCritHist.class, conditions);
        logger.log(Level.INFO, "30. Finished checking GtCommCritHist uniqueness :\n"+commCrit);
        return commCrit;
    }
    
    public GtCommCritHist getCommonCalibrationHistWithMaxRev(List<String> businessUnitList, String critCode) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();

        CriteriaQuery<GtCommCritHist> criteriaQuery = builder.createQuery(GtCommCritHist.class);
        Subquery<Long> subquery = criteriaQuery.subquery(Long.class);
        Root<GtCommCritHist> root = criteriaQuery.from(GtCommCritHist.class);
        Root<GtCommCritHist> subRoot = subquery.from(GtCommCritHist.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(subRoot.get("critCode"), critCode));
        predicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnitList));
        subquery.select(builder.max(subRoot.get("critRev"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("critCode"), critCode));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("critRev"), subquery));

        logger.log(Level.INFO, "31. About to check GtCommCritHist uniqueness for BU list : "+Arrays.toString(businessUnitList.toArray()));

        criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GtCommCritHist response = session.createQuery(criteriaQuery).uniqueResult();

        logger.log(Level.INFO, "32. Finished checking GtCommCritHist uniqueness :\n" + response);

        return response;
    }

    public GtCommCrit getCommonCalibration(String critCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        logger.log(Level.INFO, "33. About to check GtCommCrit uniqueness for BU list : "+Arrays.toString(businessUnits.toArray()));
        GtCommCrit response = querySingle(GtCommCrit.class, conditions);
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
