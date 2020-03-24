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
 * @author SriHarsha
 */
@Repository(value = "GtCategoryDAO")
@Transactional
public class GtCategoryDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtCategory> getAssetCategory(List<String> businessUnits, GtCategoryRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCategory.class);
        if (!StringHelper.isNullorEmpty(req.getCategory())) {
            if (req.getCategory().contains("%") || req.getCategory().contains("_")) {
                cr.add(Restrictions.like("category", req.getCategory()));
            } else {
                cr.add(Restrictions.eq("category", req.getCategory()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCategoryDesc())) {
            if (req.getCategoryDesc().contains("%") || req.getCategoryDesc().contains("_")) {
                cr.add(Restrictions.like("categoryDesc", req.getCategoryDesc()));
            } else {
                cr.add(Restrictions.eq("categoryDesc", req.getCategoryDesc()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        if (!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
        
        List<GtCategory> list = cr.list();
        return list;

    }

    public GtCategory getAssetCategory(String category,String rstatus,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCategory.class);
        cr.add(Restrictions.eq("category", category));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rstatus));
        GtCategory response = (GtCategory) cr.uniqueResult();
        return response;
    }
    public GtCategory duplicateAssetCategory(String category,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCategory.class);
        cr.add(Restrictions.eq("category", category));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        GtCategory response = (GtCategory) cr.uniqueResult();
        return response;
    }
    public GtCategory getCategory(String category,String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCategory.class);
        cr.add(Restrictions.eq("category", category));
        cr.add(Restrictions.eq("businessUnit", businessUnit));

        GtCategory response = (GtCategory) cr.uniqueResult();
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
