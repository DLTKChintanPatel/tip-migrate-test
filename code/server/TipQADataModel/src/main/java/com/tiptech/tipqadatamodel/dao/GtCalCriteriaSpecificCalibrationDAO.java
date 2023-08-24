// LINT_TAG A1669AE7F924620BDC07CA58A2E3626A9D6D6980EC443931EEAAE340D429922B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.domain.GtCalCriteriahst;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtCalCriteriaSpecificCalibrationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCalResultInfoObj;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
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
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", req.getToolNum()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCritCode())) {
            if (req.getCritCode().contains("%") || req.getCritCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "critCode", req.getCritCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "critCode", req.getCritCode()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCritDesc())) {
            if (req.getCritDesc().contains("%") || req.getCritDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "critDesc", req.getCritDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "critDesc", req.getCritDesc()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getClassification())) {
            if (req.getClassification().contains("%") || req.getClassification().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "classification", req.getClassification()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "classification", req.getClassification()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getSkillLevel())) {
            if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "skillLevel", req.getSkillLevel()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "skillLevel", req.getSkillLevel()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getNewArticle())) {
            if (req.getNewArticle().contains("%") || req.getNewArticle().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "newArticle", req.getNewArticle()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "newArticle", req.getNewArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCalArticle())) {
            if (req.getCalArticle().contains("%") || req.getCalArticle().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calArticle", req.getCalArticle()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calArticle", req.getCalArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmNewArticle())) {
            if (req.getAppliesToPmNewArticle().contains("%") || req.getAppliesToPmNewArticle().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmNewArticle", req.getAppliesToPmNewArticle()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmNewArticle", req.getAppliesToPmNewArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmWeekly())) {
            if (req.getAppliesToPmWeekly().contains("%") || req.getAppliesToPmWeekly().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmWeekly", req.getAppliesToPmWeekly()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmWeekly", req.getAppliesToPmWeekly()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmMonthly())) {
            if (req.getAppliesToPmMonthly().contains("%") || req.getAppliesToPmMonthly().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmMonthly", req.getAppliesToPmMonthly()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmMonthly", req.getAppliesToPmMonthly()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmQuarterly())) {
            if (req.getAppliesToPmQuarterly().contains("%") || req.getAppliesToPmQuarterly().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmQuarterly", req.getAppliesToPmQuarterly()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmQuarterly", req.getAppliesToPmQuarterly()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmSemiAnnual())) {
            if (req.getAppliesToPmSemiAnnual().contains("%") || req.getAppliesToPmSemiAnnual().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmSemiAnnual", req.getAppliesToPmSemiAnnual()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmSemiAnnual", req.getAppliesToPmSemiAnnual()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmAnnual())) {
            if (req.getAppliesToPmAnnual().contains("%") || req.getAppliesToPmAnnual().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmAnnual", req.getAppliesToPmAnnual()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmAnnual", req.getAppliesToPmAnnual()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmUses())) {
            if (req.getAppliesToPmUses().contains("%") || req.getAppliesToPmUses().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmUses", req.getAppliesToPmUses()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmUses", req.getAppliesToPmUses()));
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
            conditions.add(new QueryCondition(ConditionType.NE, "critCode", "DFLT"));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        List<GtCalCriteria> list = queryList(GtCalCriteria.class, conditions);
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
