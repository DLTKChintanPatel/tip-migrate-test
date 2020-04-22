// LINT_TAG F31812C99D485E393A224C04BEBB32A352A2DC8D4913F65B3081E02C2407D1A8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtFedSupplyClass;

import com.tiptech.tipqadatamodel.dto.GtFedSupplyClassRequestDTO;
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
@Repository(value = "GtFedSupplyClassDAO")
@Transactional
public class GtFedSupplyClassDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtFedSupplyClass> getFederalSupplyClassification(List<String> businessUnits, GtFedSupplyClassRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtFedSupplyClass.class);
        if (!StringHelper.isNullorEmpty(req.getFedSupplyClass())) {
            if (req.getFedSupplyClass().contains("%") || req.getFedSupplyClass().contains("_")) {
                cr.add(Restrictions.like("fedSupplyClass", req.getFedSupplyClass()));
            } else {
                cr.add(Restrictions.eq("fedSupplyClass", req.getFedSupplyClass()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getFedSupplyClassDesc())) {
            if (req.getFedSupplyClassDesc().contains("%") || req.getFedSupplyClassDesc().contains("_")) {
                cr.add(Restrictions.like("fedSupplyClassDesc", req.getFedSupplyClassDesc()));
            } else {
                cr.add(Restrictions.eq("fedSupplyClassDesc", req.getFedSupplyClassDesc()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        if (!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
        cr.addOrder(Order.asc("fedSupplyClass"));
        List<GtFedSupplyClass> list = cr.list();
        return list;

    }

    public GtFedSupplyClass getFederalSupplyClassification(String fedSupplyClass,String rstatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtFedSupplyClass.class);
        cr.add(Restrictions.eq("fedSupplyClass", fedSupplyClass));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rstatus));
        GtFedSupplyClass response = (GtFedSupplyClass) cr.uniqueResult();
        return response;
    }
    public GtFedSupplyClass duplicateFederalSupplyClassification(String fedSupplyClass, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtFedSupplyClass.class);
        cr.add(Restrictions.eq("fedSupplyClass", fedSupplyClass));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", rstatus));
        GtFedSupplyClass response = (GtFedSupplyClass) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateFederalSupplyClassification(GtFedSupplyClass gtFedSupplyClass, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtFedSupplyClass);
            } else {
                session.update(gtFedSupplyClass);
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

    public void deleteFederalSupplyClassification(GtFedSupplyClass fedSupplyClass) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(fedSupplyClass);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    
}
