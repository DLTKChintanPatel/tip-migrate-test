// LINT_TAG 3C82DAF4F3B93A8D20C60D640D3AB39E85EAE4868774B9ECBFEA9FC96A53CF3E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCalCriteriahst;
import com.tiptech.tipqadatamodel.dto.GtCalCriteriahstRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author CSD5596
 */
@Repository(value = "GtCalCriteriahstDAO")
@Transactional
public class GtCalCriteriahstDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GtCalCriteriahst> getGtCalCriteriahst(List<String> businessUnits, GtCalCriteriahstRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();
        
       if(req.getCritSn() != 0){
         conditions.add(new QueryCondition(ConditionType.EQ, "CritSn", req.getCritSn()));
       }
        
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

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        List<GtCalCriteriahst> list = queryList(GtCalCriteriahst.class, conditions);
        return list;

    }

    public GtCalCriteriahst getGtCalCriteriahst(List<String> businessUnits, String critCode) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.LIKE, "critCode", critCode));

        GtCalCriteriahst gtCalCriteriahst = querySingle(GtCalCriteriahst.class, conditions);
        return gtCalCriteriahst;
    }
    
    public void saveOrUpdate(GtCalCriteriahst gtCalCriteriahst, boolean isNewRecord) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtCalCriteriahst);
            } else {
                session.update(gtCalCriteriahst);
            }
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    
    
}
