// LINT_TAG C00C4D0B4CD65E2AD7A990E5017F7D000DBB35C0608DFABD5818BE458CB36406
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.domain.GtCalCriteriahst;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtCalCriteriaSpecificCalibrationRequestDTO;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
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
    
    public GtCalCriteriahst getCommonCalibration(List<String> businessUnitList, long critRev, String critCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalCriteriahst.class);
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
        GtCalCriteriahst calCrit = (GtCalCriteriahst) cr.uniqueResult();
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
        GtCalCriteriahst calCrit = (GtCalCriteriahst) cr.uniqueResult();
        return calCrit;
    }

    public GtCalCriteria getSpecificCalibration(List<String> businessUnits, String critCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalCriteria.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.like("critCode", critCode));
        GtCalCriteria gtCalCriteria = (GtCalCriteria) cr.uniqueResult();
        return gtCalCriteria;
    }
    
    public GtCalCriteria getGtCalCriteriaDefault(String businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalCriteria.class);
        cr.add(Restrictions.like("businessUnit", businessUnits));
        cr.add(Restrictions.like("toolNum", "DFLT"));
        cr.add(Restrictions.like("critCode", "DFLT"));
        GtCalCriteria gtCalCriteria = (GtCalCriteria) cr.uniqueResult();
        return gtCalCriteria;
    }

    public void saveOrUpdate(GtCalCriteria gtCalCriteria, boolean isNewRecord, List<GtCritRequiredTools> reqToolsList) {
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
            session.save(gtCommCritHist);
            for(GtCritRequiredTools item: reqToolsList){
                item.setCritCode(gtCalCriteria.getCritCode());
                item.setCritSn(gtCalCriteria.getCritSn());
                item.setCritRev(gtCalCriteria.getCritRev());
                item.setBusinessUnit(gtCalCriteria.getBusinessUnit());
                session.save(item);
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
}
