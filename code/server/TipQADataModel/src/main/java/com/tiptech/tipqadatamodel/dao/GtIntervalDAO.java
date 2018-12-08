// LINT_TAG 5893CDC4204260B9760243D7F6584DE47B722DDF84269931DACE4C9FB638516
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
        Criteria cr = session.createCriteria(GtInterval.class);
        
        if (!StringHelper.isNullorEmpty(req.getIntervalType())) {
            if (req.getIntervalType().contains("%") || req.getIntervalType().contains("_")) {
                cr.add(Restrictions.like("intervalType", req.getIntervalType()));
            } else {
                cr.add(Restrictions.eq("intervalType", req.getIntervalType()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getIntervalDesc())) {
            if (req.getIntervalDesc().contains("%") || req.getIntervalDesc().contains("_")) {
                cr.add(Restrictions.like("intervalDesc", req.getIntervalDesc()));
            } else {
                cr.add(Restrictions.eq("intervalDesc", req.getIntervalDesc()));
            }
        }
        
        if("T".equals(req.getAlwInterQtyCheckInUpdate())) {
            cr.add(Restrictions.eq("alwInterQtyCheckInUpdate", "T"));
        } else if("F".equals(req.getAlwInterQtyCheckInUpdate())) {
            cr.add(Restrictions.eq("alwInterQtyCheckInUpdate", "F"));
        }
        if("T".equals(req.getAlwInterQtyPmUpdate())) {
            cr.add(Restrictions.eq("alwInterQtyPmUpdate", "T"));
        } else if("F".equals(req.getAlwInterQtyPmUpdate())) {
            cr.add(Restrictions.eq("alwInterQtyPmUpdate", "F"));
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
         if(!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
        
        List<GtInterval> list = cr.list();
        return list;

    }

    public GtInterval getIntervalType(String intervalType, String rstatus,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtInterval.class);
        cr.add(Restrictions.eq("intervalType", intervalType));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rstatus));
        GtInterval response = (GtInterval) cr.uniqueResult();
        return response;
    }
    public GtInterval duplicateIntervalType(String intervalType, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtInterval.class);
        cr.add(Restrictions.eq("intervalType", intervalType));
        cr.add(Restrictions.in("businessUnit", businessUnits));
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
