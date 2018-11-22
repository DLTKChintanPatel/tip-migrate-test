// LINT_TAG D1E7FB881121071F7C4F34E200094F456E154FB273F0D91F0675E106AE1A41FB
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
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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
public class GtCategoryDAO extends BaseDAO {
 final static Logger logger = LogManager.getLogger(GtCategoryDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<GtCategory> getAssetCategory(List<String> businessUnits, GtCategoryRequestDTO req) {

        logger.info("getAssetCategory method started");
        logger.info("input businessUnits"+businessUnits);
        logger.info("input req"+req);
        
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
                cr.add(Restrictions.like("categoryDesc",req.getCategoryDesc()));
            } else {
                cr.add(Restrictions.eq("categoryDesc", req.getCategoryDesc()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));

        if (!StringHelper.isNullorEmpty(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        }
        List<GtCategory> list = cr.list();
        logger.info("response:"+list.size()+"--"+list);
        logger.info("getAssetCategory resp:"+getAssetCategory(req.getCategory(),businessUnits));
        
        return list;

    }

    public GtCategory getAssetCategory(String category, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCategory.class);
        cr.add(Restrictions.eq("category", category));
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
