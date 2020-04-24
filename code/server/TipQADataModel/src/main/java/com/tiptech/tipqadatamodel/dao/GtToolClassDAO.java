// LINT_TAG B3AACEB81FE6570AB1C3AA7E4EB8357B692B606D7D02B92150BA66CA69D7F8D9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GtToolClass;
import com.tiptech.tipqadatamodel.dto.GtToolClassRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtToolClassDAO")
@Transactional

public class GtToolClassDAO {
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtToolClass> getAssetClassification(List<String> businessUnits, GtToolClassRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolClass.class);

        if (!StringHelper.isNullorEmpty(req.getToolClass())) {
            if (req.getToolClass().contains("%") || req.getToolClass().contains("_")) {
                cr.add(Restrictions.like("toolClass", req.getToolClass()));
            } else {
                cr.add(Restrictions.eq("toolClass", req.getToolClass()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolClassDesc())) {
            if (req.getToolClassDesc().contains("%") || req.getToolClassDesc().contains("_")) {
                cr.add(Restrictions.like("toolClassDesc", req.getToolClassDesc()));
            } else {
                cr.add(Restrictions.eq("toolClassDesc", req.getToolClassDesc()));
            }
        }      
        cr.add(Restrictions.in("businessUnit", businessUnits));
       
        if (!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
        cr.addOrder(Order.asc("toolClass"));
        List<GtToolClass> list = cr.list();
        return list;

    }

    public GtToolClass getAssetClassification(String toolClass, String rstatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolClass.class);
        cr.add(Restrictions.eq("toolClass", toolClass));
        cr.add(Restrictions.in("businessUnit", businessUnits));
         cr.add(Restrictions.eq("RStatus", rstatus));
        GtToolClass response = (GtToolClass) cr.uniqueResult();
        return response;
    }
    public GtToolClass duplicateAssetClassification(String toolClass, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolClass.class);
        cr.add(Restrictions.eq("toolClass", toolClass));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        GtToolClass response = (GtToolClass) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateAssetClassification(GtToolClass toolClass, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                session.save(toolClass);
            } else {
                session.update(toolClass);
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
    
    public void deleteAssetClassification(GtToolClass toolClass) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(toolClass);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
}
