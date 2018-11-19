// LINT_TAG 1481945CDEE2A589185DEE7584978EB0B89043604E4233D8881EFE11A1ADC0E9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtInterval;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.dto.GtIntervalRequestDTO;
//import com.tiptech.tipqadatamodel.dto.GtLocationRequestDTO;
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
@Repository(value = "GtIntervalDAO")
@Transactional
public class GtIntervalDAO {
    
     @Autowired
    
    private SessionFactory sessionFactory;

    public List<GtInterval> getIntervalType(List<String> businessUnits, GtIntervalRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtLocation.class);
        
        if (!StringHelper.isNullorEmpty(req.getIntervalType())) {
            if (req.getIntervalType().contains("%") || req.getIntervalType().contains("_")) {
                cr.add(Restrictions.like("IntervalType", req.getIntervalType()));
            } else {
                cr.add(Restrictions.eq("IntervalType", req.getIntervalType()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getIntervalDesc())) {
            if (req.getIntervalDesc().contains("%") || req.getIntervalDesc().contains("_")) {
                cr.add(Restrictions.like("IntervalDesc", req.getIntervalDesc()));
            } else {
                cr.add(Restrictions.eq("IntervalDesc", req.getIntervalDesc()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAlwInterQtyCheckInUpdate())) {
            if (req.getAlwInterQtyCheckInUpdate().contains("%") || req.getAlwInterQtyCheckInUpdate().contains("_")) {
                cr.add(Restrictions.like("AlwInterQtyCheckInUpdate", req.getAlwInterQtyCheckInUpdate()));
            } else {
                cr.add(Restrictions.eq("AlwInterQtyCheckInUpdate", req.getAlwInterQtyCheckInUpdate()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAlwInterQtyPmUpdate())) {
            if (req.getAlwInterQtyPmUpdate().contains("%") || req.getAlwInterQtyPmUpdate().contains("_")) {
                cr.add(Restrictions.like("AlwInterQtyPmUpdate", req.getAlwInterQtyPmUpdate()));
            } else {
                cr.add(Restrictions.eq("AlwInterQtyPmUpdate", req.getAlwInterQtyPmUpdate()));
            }
        }
       
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GtInterval> list = cr.list();
        return list;

    }

    public GtInterval getIntervalType(String intervalType, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtInterval.class);
        cr.add(Restrictions.eq("intervalType", intervalType));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        GtInterval response = (GtInterval) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateIntervalType(GtInterval gtInterval, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtInterval);
            } else {
                session.update(gtInterval);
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

    public void deleteIntervalType(GtInterval interval) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(interval);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    


    
}
