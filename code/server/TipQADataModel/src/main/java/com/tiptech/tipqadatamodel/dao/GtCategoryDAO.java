// LINT_TAG 73F66F2482B61589E8B6E034B2EB560AC384B6E17CB48479AC270764199D491B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCategory;
import com.tiptech.tipqadatamodel.dto.GtCategoryRequestDTO;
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
@Repository(value = "GtCategoryDAO")
@Transactional
public class GtCategoryDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtCategory> getAssetCategory(List<String> businessUnits, GtCategoryRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(req.getCategory())) {
            if (req.getCategory().contains("%") || req.getCategory().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "category", req.getCategory()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "category", req.getCategory()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCategoryDesc())) {
            if (req.getCategoryDesc().contains("%") || req.getCategoryDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "categoryDesc", req.getCategoryDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "categoryDesc", req.getCategoryDesc()));
            }
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        
        if (!StringHelper.isNullorEmpty(req.getStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getStatus()));
        }
        
        List<GtCategory> list = queryList(GtCategory.class, conditions, session);
        return list;

    }

    public GtCategory getAssetCategory(String category, String rstatus, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "category", category));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        GtCategory response = querySingle(GtCategory.class, conditions);
        return response;
    }

    public GtCategory getCategory(String category, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "category", category));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        GtCategory response = querySingle(GtCategory.class, conditions);
        return response;
    }

    public void saveOrUpdateAssetCategory(GtCategory gtCategory, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtCategory);
            } else {
                session.update(gtCategory);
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

    public void deleteAssetCategory(GtCategory category) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(category);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
}
