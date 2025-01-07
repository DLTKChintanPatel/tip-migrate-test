// LINT_TAG A1669AE7F924620BDC07CA58A2E3626A9D6D6980EC443931EEAAE340D429922B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.domain.GtCalCriteriahst;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtCalCriteriaSpecificCalibrationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCalResultInfoObj;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static java.util.Objects.isNull;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author CSD5596
 */
@Repository(value = "GtCalCriteriaSpecificCalibrationDAO")
@Transactional
public class GtCalCriteriaSpecificCalibrationDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(GtCalCriteriaSpecificCalibrationDAO.class);	
        
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtCalCriteria> getSpecificCalibration(List<String> businessUnits, GtCalCriteriaSpecificCalibrationRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtCalCriteriahst> criteria = builder.createQuery(GtCalCriteriahst.class);
        Root<GtCalCriteriahst> root = criteria.from(GtCalCriteriahst.class);

        final List<Predicate> predicates = new ArrayList<>();

        Subquery<Long> maxRevisionSubquery = criteria.subquery(Long.class);
        Root<GtCalCriteriahst> subRoot = maxRevisionSubquery.from(GtCalCriteriahst.class);
        maxRevisionSubquery.select(builder.max(subRoot.get("critRev")))
                .where(builder.equal(subRoot.get("critSn"), root.get("critSn")));
        predicates.add(builder.equal(root.get("critRev"), maxRevisionSubquery));

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                predicates.add(builder.like(root.get("toolNum"), req.getToolNum()));
            } else {
                predicates.add(builder.equal(root.get("toolNum"), req.getToolNum()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCritCode())) {
            if (req.getCritCode().contains("%") || req.getCritCode().contains("_")) {
                predicates.add(builder.like(root.get("critCode"), req.getCritCode()));
            } else {
                predicates.add(builder.equal(root.get("critCode"), req.getCritCode()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCritDesc())) {
            if (req.getCritDesc().contains("%") || req.getCritDesc().contains("_")) {
                predicates.add(builder.like(root.get("critDesc"), req.getCritDesc()));
            } else {
                predicates.add(builder.equal(root.get("critDesc"), req.getCritDesc()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getClassification())) {
            if (req.getClassification().contains("%") || req.getClassification().contains("_")) {
                predicates.add(builder.like(root.get("classification"), req.getClassification()));
            } else {
                predicates.add(builder.equal(root.get("classification"), req.getClassification()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getSkillLevel())) {
            if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                predicates.add(builder.like(root.get("skillLevel"), req.getSkillLevel()));
            } else {
                predicates.add(builder.equal(root.get("skillLevel"), req.getSkillLevel()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getNewArticle())) {
            if (req.getNewArticle().contains("%") || req.getNewArticle().contains("_")) {
                predicates.add(builder.like(root.get("newArticle"), req.getNewArticle()));
            } else {
                predicates.add(builder.equal(root.get("newArticle"), req.getNewArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCalArticle())) {
            if (req.getCalArticle().contains("%") || req.getCalArticle().contains("_")) {
                predicates.add(builder.like(root.get("calArticle"), req.getCalArticle()));
            } else {
                predicates.add(builder.equal(root.get("calArticle"), req.getCalArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmNewArticle())) {
            if (req.getAppliesToPmNewArticle().contains("%") || req.getAppliesToPmNewArticle().contains("_")) {
                predicates.add(builder.like(root.get("appliesToPmNewArticle"), req.getAppliesToPmNewArticle()));
            } else {
                predicates.add(builder.equal(root.get("appliesToPmNewArticle"), req.getAppliesToPmNewArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmWeekly())) {
            if (req.getAppliesToPmWeekly().contains("%") || req.getAppliesToPmWeekly().contains("_")) {
                predicates.add(builder.like(root.get("appliesToPmWeekly"), req.getAppliesToPmWeekly()));
            } else {
                predicates.add(builder.equal(root.get("appliesToPmWeekly"), req.getAppliesToPmWeekly()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmMonthly())) {
            if (req.getAppliesToPmMonthly().contains("%") || req.getAppliesToPmMonthly().contains("_")) {
                predicates.add(builder.like(root.get("appliesToPmMonthly"), req.getAppliesToPmMonthly()));
            } else {
                predicates.add(builder.equal(root.get("appliesToPmMonthly"), req.getAppliesToPmMonthly()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmQuarterly())) {
            if (req.getAppliesToPmQuarterly().contains("%") || req.getAppliesToPmQuarterly().contains("_")) {
                predicates.add(builder.like(root.get("appliesToPmQuarterly"), req.getAppliesToPmQuarterly()));
            } else {
                predicates.add(builder.equal(root.get("appliesToPmQuarterly"), req.getAppliesToPmQuarterly()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmSemiAnnual())) {
            if (req.getAppliesToPmSemiAnnual().contains("%") || req.getAppliesToPmSemiAnnual().contains("_")) {
                predicates.add(builder.like(root.get("appliesToPmSemiAnnual"), req.getAppliesToPmSemiAnnual()));
            } else {
                predicates.add(builder.equal(root.get("appliesToPmSemiAnnual"), req.getAppliesToPmSemiAnnual()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmAnnual())) {
            if (req.getAppliesToPmAnnual().contains("%") || req.getAppliesToPmAnnual().contains("_")) {
                predicates.add(builder.like(root.get("appliesToPmAnnual"), req.getAppliesToPmAnnual()));
            } else {
                predicates.add(builder.equal(root.get("appliesToPmAnnual"), req.getAppliesToPmAnnual()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmUses())) {
            if (req.getAppliesToPmUses().contains("%") || req.getAppliesToPmUses().contains("_")) {
                predicates.add(builder.like(root.get("appliesToPmUses"), req.getAppliesToPmUses()));
            } else {
                predicates.add(builder.equal(root.get("appliesToPmUses"), req.getAppliesToPmUses()));
            }
        }
        /*if (!StringHelper.isNullorEmpty(req.getBusinessUnit())) {
            if (req.getBusinessUnit().contains("%") || req.getBusinessUnit().contains("_")) {
                cr.add(Restrictions.like("businessUnit", req.getBusinessUnit()));
            } else {
                cr.add(Restrictions.eq("businessUnit", req.getBusinessUnit()));
            }
        }*/
        if(StringHelper.isNullorEmpty(req.getCritCode())){
            predicates.add(builder.not(builder.equal(root.get("critCode"), "DFLT")));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));

        List<String> excludedProperties = new ArrayList<>();
        excludedProperties.add("gtCalCriteriahstPk");
        if(req.isActive()) {
            predicates.add(builder.not(builder.isNull(root.get("gtCalCriteriaPk"))));
        } else {
            predicates.add(builder.isNull(root.get("gtCalCriteriaPk")));
            excludedProperties.add("gtCalCriteriaPk");
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GtCalCriteriahst> criteriaHistList = session.createQuery(criteria).getResultList();
        List<GtCalCriteria> list = new ArrayList<>();
        for(GtCalCriteriahst critHist : criteriaHistList) {
            GtCalCriteria calCriteria = new GtCalCriteria();
            BeanUtils.copyProperties(critHist, calCriteria, excludedProperties.toArray(new String[excludedProperties.size()]));
            list.add(calCriteria);
        }
        return list;

    }

    public GtCalCriteriahst getCommonCalibration(String businessUnit, long critRev, long critSn) {
        //snippet to get the latest revision from history table
        /*List<GtCommCritHist> gtCommCritHist = (List<GtCommCritHist>) cr.list();
        if (gtCommCritHist != null && !gtCommCritHist.isEmpty()) {
            return gtCommCritHist.get(0);
        } else {
            return null;

        }*/
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        logger.log(Level.INFO, "11. About to check GtCalCriteriahst uniqueness");
        GtCalCriteriahst calCrit = querySingle(GtCalCriteriahst.class, conditions);
        logger.log(Level.INFO, "12. Finished checking GtCalCriteriahst uniqueness :\n"+calCrit);
        return calCrit;
    }

    public GtCalCriteriahst getSpecCalibrationHist(List<String> businessUnitList, String critCode, String toolNum) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "critRev"));
        logger.log(Level.INFO, "13. About to check GtCalCriteriahst uniqueness for BU list : "+Arrays.toString(businessUnitList.toArray()));
        List<GtCalCriteriahst> queryList = queryList(GtCalCriteriahst.class, conditions, orders, 1);
        GtCalCriteriahst calCrit = !isNull(queryList) && queryList.size() > 0 ? queryList.get(0) : null;
        logger.log(Level.INFO, "14. Finished checking GtCalCriteriahst uniqueness :\n"+calCrit);
        return calCrit;
    }

    public GtCalCriteriahst getSpecCalibrationHistHighestRevision(List<String> businessUnitList, Long critSn) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "critRev"));
        List<GtCalCriteriahst> queryList = queryList(GtCalCriteriahst.class, conditions, orders, 1);
        GtCalCriteriahst calCrit = !isListNullOrEmpty(queryList) ? queryList.get(0) : null;
        return calCrit;
    }

    public GtCalCriteria getSpecificCalibrationByCritCode(List<String> businessUnits, String critCode, String toolNum) {
        logger.log(Level.INFO, "15. About to check gtCalCriteria uniqueness for BU list : "+Arrays.toString(businessUnits.toArray()));
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        GtCalCriteria gtCalCriteria = querySingle(GtCalCriteria.class, conditions);
        logger.log(Level.INFO, "16. Finished checking GtCalCriteria uniqueness :\n"+gtCalCriteria);
        return gtCalCriteria;
    }
    
    public GtCalCriteria getSpecificCalibrationByCritSn(List<String> businessUnits, long critSn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        logger.log(Level.INFO, "100. About to check gtCalCriteria uniqueness for BU list : "+Arrays.toString(businessUnits.toArray()));
        GtCalCriteria gtCalCriteria = querySingle(GtCalCriteria.class, conditions);
        logger.log(Level.INFO, "101. Finished checking GtCalCriteria uniqueness :\n"+gtCalCriteria);
        return gtCalCriteria;
    }
    
    public GtCalCriteria getGtCalCriteriaDefault(String businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.LIKE, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", "DFLT"));
        conditions.add(new QueryCondition(ConditionType.LIKE, "critCode", "DFLT"));
        logger.log(Level.INFO, "17. About to check default gtCalCriteria uniqueness for BU: "+businessUnits);
        GtCalCriteria gtCalCriteria = querySingle(GtCalCriteria.class, conditions);
        logger.log(Level.INFO, "18. Finished checking default GtCalCriteria uniqueness");
        return gtCalCriteria;
    }

    public void saveOrUpdate(GtCalCriteria gtCalCriteria, boolean isNewRecord, List<GtCritRequiredTools> reqToolsList, long memoHistMtsn) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        ZNextId zNextId = null;
        if (gtCalCriteria.getCritSn()== 0) {
            zNextId = getNext("GT_CRITERIA", gtCalCriteria.getBusinessUnit(), "CRIT_SN");
            gtCalCriteria.setCritSn(zNextId.getNextId());
        } 
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtCalCriteria);
            } else {
                session.update(gtCalCriteria);
            }
             List<String> businessUnits = new ArrayList<>();
            businessUnits.add(gtCalCriteria.getBusinessUnit());
            String[] excluded = {"gtCommCritPk"};
            GtCalCriteriahst gtCommCritHist = new GtCalCriteriahst();
            BeanUtils.copyProperties(gtCalCriteria, gtCommCritHist, excluded);
            gtCommCritHist.setInstMtsn(memoHistMtsn);
            session.save(gtCommCritHist);
            if(!isNull(reqToolsList)){
                for(GtCritRequiredTools item: reqToolsList){
                    item.setCritCode(gtCalCriteria.getCritCode());
                    item.setCritSn(gtCalCriteria.getCritSn());
                    item.setCritRev(gtCalCriteria.getCritRev());
                    item.setBusinessUnit(gtCalCriteria.getBusinessUnit());
                    session.save(item);
                }
            }
            transaction.commit();
            session.close();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public void deleteGtSpecCriteria(GtCalCriteria gtSpecCrit) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(gtSpecCrit);
            String[] excluded = {"gtCalCriteriaPk",};
            GtCalCriteriahst gtSpecCritHist = new GtCalCriteriahst();
            BeanUtils.copyProperties(gtSpecCrit, gtSpecCritHist, excluded);
            gtSpecCritHist.setCritRev(gtSpecCrit.getCritRev() + 1);
            session.save(gtSpecCritHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public List<GtCalResultInfoObj> getGtCalResultWithSpecCritInfo(List<String> businessUnits, long gtsn){
        StringBuilder sql = new StringBuilder(4096);
        List<GtCalResultInfoObj> response = new ArrayList<>();
        sql.append("select GT_CAL_RESULT.CRIT_CODE, GT_CAL_RESULT.CRIT_TYPE, GT_CAL_RESULT.CRIT_SN, GT_CAL_RESULT.BUSINESS_UNIT, GT_CAL_CRITERIA.MEASUREMENT_TYPE, GT_CAL_CRITERIA.PRELOAD_QTY_TYPE, GT_CAL_CRITERIA.NUMBER_ROWS_PER_PIECE "
                + "from GT_CAL_RESULT INNER JOIN GT_CAL_CRITERIA ON GT_CAL_RESULT.CRIT_CODE = GT_CAL_CRITERIA.CRIT_CODE \n" +
                "  and GT_CAL_RESULT.BUSINESS_UNIT = GT_CAL_CRITERIA.BUSINESS_UNIT \n" +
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

    public List<GtCalCriteriahst> getSpecificCalibrationHistList(List<String> businessUnits, String toolNum) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.IN, "toolNum", toolNum));
        List<GtCalCriteriahst> gtCalCriterias = queryList(GtCalCriteriahst.class, conditions);
        return gtCalCriterias;
    }

    public List<GtCalCriteria> getSpecificCalibrationList(List<String> businessUnits, String toolNum) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        List<GtCalCriteria> gtCalCriterias = queryList(GtCalCriteria.class, conditions);

        return gtCalCriterias;
    }
}
