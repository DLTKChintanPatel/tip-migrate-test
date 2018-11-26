// LINT_TAG 97C82AF1D3450C91A174556E040E8C45C8124DE2021A649FD05E83D3D9BE5D26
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
                cr.add(Restrictions.like("Category", req.getCategory()));
            } else {
                cr.add(Restrictions.eq("Category", req.getCategory()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCategoryDesc())) {
            if (req.getCategoryDesc().contains("%") || req.getCategoryDesc().contains("_")) {
                cr.add(Restrictions.like("CategoryDesc", req.getCategoryDesc()));
            } else {
                cr.add(Restrictions.eq("CategoryDesc", req.getCategoryDesc()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GtCategory> list = cr.list();
        return list;

    }

    public GtCategory getAssetCategory(String Category, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCategory.class);
        cr.add(Restrictions.eq("Category", Category));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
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
