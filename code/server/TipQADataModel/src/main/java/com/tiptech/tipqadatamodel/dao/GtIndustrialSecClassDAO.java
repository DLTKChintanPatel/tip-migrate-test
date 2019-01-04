// LINT_TAG 4A80CE69F45EF3801A196EA22B1111E58087270E7C276D6369EC090B87080E7E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtIndustrialSecClass;

import com.tiptech.tipqadatamodel.dto.GtIndustrialSecClassRequestDTO;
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
@Repository(value = "GtIndustrialSecClassDAO")
@Transactional
public class GtIndustrialSecClassDAO {
 
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtIndustrialSecClass> getIndustrialSecurityClassification(List<String> businessUnits, GtIndustrialSecClassRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtIndustrialSecClass.class);
        if (!StringHelper.isNullorEmpty(req.getIndustrialSecClass())) {
            if (req.getIndustrialSecClass().contains("%") || req.getIndustrialSecClass().contains("_")) {
                cr.add(Restrictions.like("industrialSecClass", req.getIndustrialSecClass()));
            } else {
                cr.add(Restrictions.eq("industrialSecClass", req.getIndustrialSecClass()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getIndustrialSecClassDesc())) {
            if (req.getIndustrialSecClassDesc().contains("%") || req.getIndustrialSecClassDesc().contains("_")) {
                cr.add(Restrictions.like("industrialSecClassDesc", req.getIndustrialSecClassDesc()));
            } else {
                cr.add(Restrictions.eq("industrialSecClassDesc", req.getIndustrialSecClassDesc()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
         if(!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
        
        List<GtIndustrialSecClass> list = cr.list();
        return list;

    }
    
    public GtIndustrialSecClass getIndustrialSecurityClassification(String industrialSecClass,String rstatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtIndustrialSecClass.class);
        cr.add(Restrictions.eq("industrialSecClass", industrialSecClass));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rstatus));
        GtIndustrialSecClass response = (GtIndustrialSecClass) cr.uniqueResult();
        return response;
    }
    
    public GtIndustrialSecClass duplicateIndustrialSecurityClassification(String industrialSecClass,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtIndustrialSecClass.class);
        cr.add(Restrictions.eq("industrialSecClass", industrialSecClass));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtIndustrialSecClass response = (GtIndustrialSecClass) cr.uniqueResult();
        return response;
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
