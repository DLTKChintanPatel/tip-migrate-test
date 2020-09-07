// LINT_TAG B4907CE54C654C25A4B53252F193BBFC389EA70537652133B28E66692A4B4AAB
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
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalCriteria.class);
        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("toolNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("toolNum", req.getToolNum()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCritCode())) {
            if (req.getCritCode().contains("%") || req.getCritCode().contains("_")) {
                cr.add(Restrictions.like("critCode", req.getCritCode()));
            } else {
                cr.add(Restrictions.eq("critCode", req.getCritCode()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCritDesc())) {
            if (req.getCritDesc().contains("%") || req.getCritDesc().contains("_")) {
                cr.add(Restrictions.like("critDesc", req.getCritDesc()));
            } else {
                cr.add(Restrictions.eq("critDesc", req.getCritDesc()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getClassification())) {
            if (req.getClassification().contains("%") || req.getClassification().contains("_")) {
                cr.add(Restrictions.like("classification", req.getClassification()));
            } else {
                cr.add(Restrictions.eq("classification", req.getClassification()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getSkillLevel())) {
            if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                cr.add(Restrictions.like("skillLevel", req.getSkillLevel()));
            } else {
                cr.add(Restrictions.eq("skillLevel", req.getSkillLevel()));
            }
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

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmNewArticle())) {
            if (req.getAppliesToPmNewArticle().contains("%") || req.getAppliesToPmNewArticle().contains("_")) {
                cr.add(Restrictions.like("appliesToPmNewArticle", req.getAppliesToPmNewArticle()));
            } else {
                cr.add(Restrictions.eq("appliesToPmNewArticle", req.getAppliesToPmNewArticle()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmWeekly())) {
            if (req.getAppliesToPmWeekly().contains("%") || req.getAppliesToPmWeekly().contains("_")) {
                cr.add(Restrictions.like("appliesToPmWeekly", req.getAppliesToPmWeekly()));
            } else {
                cr.add(Restrictions.eq("appliesToPmWeekly", req.getAppliesToPmWeekly()));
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

        if (!StringHelper.isNullorEmpty(req.getAppliesToPmUses())) {
            if (req.getAppliesToPmUses().contains("%") || req.getAppliesToPmUses().contains("_")) {
                cr.add(Restrictions.like("appliesToPmUses", req.getAppliesToPmUses()));
            } else {
                cr.add(Restrictions.eq("appliesToPmUses", req.getAppliesToPmUses()));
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
            cr.add(Restrictions.ne("critCode", "DFLT"));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));

        List<GtCalCriteria> list = cr.list();
        return list;

    }
    
    public GtCalCriteriahst getCommonCalibration(String businessUnit, long critRev, long critSn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalCriteriahst.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("critRev", critRev));
        cr.add(Restrictions.eq("critSn", critSn));
        //snippet to get the latest revision from history table
        /*List<GtCommCritHist> gtCommCritHist = (List<GtCommCritHist>) cr.list();
        if (gtCommCritHist != null && !gtCommCritHist.isEmpty()) {
            return gtCommCritHist.get(0);
        } else {
            return null;

        }*/
        logger.log(Level.INFO, "11. About to check GtCalCriteriahst uniqueness");
        GtCalCriteriahst calCrit = (GtCalCriteriahst) cr.uniqueResult();
        logger.log(Level.INFO, "12. Finished checking GtCalCriteriahst uniqueness :\n"+calCrit);
        return calCrit;
    }
    
    public GtCalCriteriahst getSpecCalibrationHist(List<String> businessUnitList, String critCode, String toolNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalCriteriahst.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("critCode", critCode));
        cr.add(Restrictions.eq("toolNum", toolNum));
        cr.addOrder(Order.desc("critRev"));
        cr.setMaxResults(1);
        logger.log(Level.INFO, "13. About to check GtCalCriteriahst uniqueness for BU list : "+Arrays.toString(businessUnitList.toArray()));
        GtCalCriteriahst calCrit = (GtCalCriteriahst) cr.uniqueResult();
        logger.log(Level.INFO, "14. Finished checking GtCalCriteriahst uniqueness :\n"+calCrit);
        return calCrit;
    }

    public GtCalCriteria getSpecificCalibrationByCritCode(List<String> businessUnits, String critCode, String toolNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalCriteria.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("critCode", critCode));
        cr.add(Restrictions.eq("toolNum", toolNum));
        logger.log(Level.INFO, "15. About to check gtCalCriteria uniqueness for BU list : "+Arrays.toString(businessUnits.toArray()));
        GtCalCriteria gtCalCriteria = (GtCalCriteria) cr.uniqueResult();
        logger.log(Level.INFO, "16. Finished checking GtCalCriteria uniqueness :\n"+gtCalCriteria);
        return gtCalCriteria;
    }
    
    public GtCalCriteria getSpecificCalibrationByCritSn(List<String> businessUnits, long critSn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalCriteria.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("critSn", critSn));
        logger.log(Level.INFO, "100. About to check gtCalCriteria uniqueness for BU list : "+Arrays.toString(businessUnits.toArray()));
        GtCalCriteria gtCalCriteria = (GtCalCriteria) cr.uniqueResult();
        logger.log(Level.INFO, "101. Finished checking GtCalCriteria uniqueness :\n"+gtCalCriteria);
        return gtCalCriteria;
    }
    
    public GtCalCriteria getGtCalCriteriaDefault(String businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalCriteria.class);
        cr.add(Restrictions.like("businessUnit", businessUnits));
        cr.add(Restrictions.like("toolNum", "DFLT"));
        cr.add(Restrictions.like("critCode", "DFLT"));
        logger.log(Level.INFO, "17. About to check default gtCalCriteria uniqueness for BU: "+businessUnits);
        GtCalCriteria gtCalCriteria = (GtCalCriteria) cr.uniqueResult();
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
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalCriteriahst.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.in("toolNum", toolNum));
        List<GtCalCriteriahst> gtCalCriterias = cr.list();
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
