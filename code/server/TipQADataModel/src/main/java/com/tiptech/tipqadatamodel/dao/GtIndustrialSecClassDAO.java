// LINT_TAG 78F4045356706107C9531423179BB1CFD66150636398C21DAC01CF51225A661B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtIndustrialSecClass;
import com.tiptech.tipqadatamodel.dto.GtIndustrialSecClassRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtIndustrialSecClassDAO")
@Transactional
public class GtIndustrialSecClassDAO extends BaseDAO{
 
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtIndustrialSecClass> getIndustrialSecurityClassification(List<String> businessUnits, GtIndustrialSecClassRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();

        if (!StringHelper.isNullorEmpty(req.getIndustrialSecClass())) {
            if (req.getIndustrialSecClass().contains("%") || req.getIndustrialSecClass().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "industrialSecClass", req.getIndustrialSecClass()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "industrialSecClass", req.getIndustrialSecClass()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getIndustrialSecClassDesc())) {
            if (req.getIndustrialSecClassDesc().contains("%") || req.getIndustrialSecClassDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "industrialSecClassDesc", req.getIndustrialSecClassDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "industrialSecClassDesc", req.getIndustrialSecClassDesc()));
            }
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        
        if(!StringHelper.isNullorEmpty(req.getStatus())) {
             conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getStatus()));
        }

         return queryList(GtIndustrialSecClass.class, conditions);
    }
    
    public GtIndustrialSecClass getIndustrialSecurityClassification(String industrialSecClass,String rstatus, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "industrialSecClass", industrialSecClass));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        return querySingle(GtIndustrialSecClass.class, conditions);
    }

    public void saveOrUpdateIndustrialSecurityClassification(GtIndustrialSecClass gtIndustrialSecClass, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtIndustrialSecClass);
            } else {
                session.update(gtIndustrialSecClass);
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

    public void deleteIndustrialSecurityClassification(GtIndustrialSecClass industrialSecClass) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(industrialSecClass);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
}
