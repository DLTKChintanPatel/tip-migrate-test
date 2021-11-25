// LINT_TAG 88814C9BFF68627215D689C91159EAEE766E3CD53D97D646F0A07B57A10D3C3B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import com.tiptech.tipqadatamodel.dto.RiskAssessmentLevelListRequestDTO;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Repository(value = "GRiskAssessmentLevelDAO")
@Transactional
public class GRiskAssessmentLevelDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GRiskAssessmentLevel> getRiskAssessmentLevel(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GRiskAssessmentLevel.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("displayOrder"));
        cr.addOrder(Order.asc("riskAssessmentLevel"));
        List<GRiskAssessmentLevel> riskAssessmentLevel = cr.list();
        return riskAssessmentLevel;
    }
    
    public GRiskAssessmentLevel getRiskAssessmentLevel(String riskAssessmentLevel, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GRiskAssessmentLevel.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("riskAssessmentLevel", riskAssessmentLevel));
        GRiskAssessmentLevel caRiskAssessmentLevel = (GRiskAssessmentLevel) cr.uniqueResult();
        return caRiskAssessmentLevel;
    }

    public List<GRiskAssessmentLevel> getRiskAssessmentLevelList(String riskAssessmentLevel, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "riskAssessmentLevel", riskAssessmentLevel));
        return queryList(GRiskAssessmentLevel.class, conditions);
    }

    public List<GRiskAssessmentLevel> getRiskAssessmentLevelsByQuery(RiskAssessmentLevelListRequestDTO req, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GRiskAssessmentLevel.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (!isNullorEmpty(req.getRiskAssessmentLevel())) {
            if(req.getRiskAssessmentLevel().contains("%") || req.getRiskAssessmentLevel().contains("_")) {
                cr.add(Restrictions.like("riskAssessmentLevel", req.getRiskAssessmentLevel()));                
            } else {
                cr.add(Restrictions.eq("riskAssessmentLevel", req.getRiskAssessmentLevel()));
            }
        }
        if (!isNullorEmpty(req.getRiskAssessmentDescription())) {
            if(req.getRiskAssessmentDescription().contains("%") || req.getRiskAssessmentDescription().contains("_")) {
                cr.add(Restrictions.like("riskAssessmentDescription", req.getRiskAssessmentDescription()));                
            } else {
                cr.add(Restrictions.eq("riskAssessmentDescription", req.getRiskAssessmentDescription()));
            }
        }
        if ("I".equals(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", "I"));
        } else {
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        cr.addOrder(Order.asc("displayOrder"));
        cr.addOrder(Order.asc("riskAssessmentLevel"));
        List<GRiskAssessmentLevel> riskAssessmentLevels = cr.list();
        return riskAssessmentLevels;
    }
    
    public Boolean updateRiskAssessmentLevelRecord(GRiskAssessmentLevel caRiskAssessmentLevel) throws Exception{
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(caRiskAssessmentLevel);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

}
