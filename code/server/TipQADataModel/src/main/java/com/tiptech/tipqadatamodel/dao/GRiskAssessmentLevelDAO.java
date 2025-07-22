// LINT_TAG E59F9D9201C14212D9464CBCB7791FF9782E49ECD6FE613D9AAAB906BB0255A3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRiskAssessmentLevel;
import com.tiptech.tipqadatamodel.dto.RiskAssessmentLevelListRequestDTO;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "displayOrder"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "riskAssessmentLevel"));
        List<GRiskAssessmentLevel> riskAssessmentLevel = queryList(GRiskAssessmentLevel.class, conditions, orderConditions, session);
        return riskAssessmentLevel;
    }
    
    public GRiskAssessmentLevel getRiskAssessmentLevel(String riskAssessmentLevel, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "riskAssessmentLevel", riskAssessmentLevel));
        GRiskAssessmentLevel caRiskAssessmentLevel = querySingle(session, GRiskAssessmentLevel.class, conditions);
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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!isNullorEmpty(req.getRiskAssessmentLevel())) {
            if(req.getRiskAssessmentLevel().contains("%") || req.getRiskAssessmentLevel().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "riskAssessmentLevel", req.getRiskAssessmentLevel()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "riskAssessmentLevel", req.getRiskAssessmentLevel()));
            }
        }
        if (!isNullorEmpty(req.getRiskAssessmentDescription())) {
            if(req.getRiskAssessmentDescription().contains("%") || req.getRiskAssessmentDescription().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.ILIKE, "riskAssessmentDescription", req.getRiskAssessmentDescription()));
            } else {
                conditions.add(new QueryCondition(ConditionType.IEQ, "riskAssessmentDescription", req.getRiskAssessmentDescription()));
            }
        }
        if ("I".equals(req.getRStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "I"));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "displayOrder"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "riskAssessmentLevel"));
        List<GRiskAssessmentLevel> riskAssessmentLevels = queryList(GRiskAssessmentLevel.class, conditions, orderConditions, session);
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
