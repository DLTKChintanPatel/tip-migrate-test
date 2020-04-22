// LINT_TAG C49060D9CA75C86E45BD9E7293770C60C7E0E7393E2F811BA49E2731AD33C8D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtToolCriticality;
import com.tiptech.tipqadatamodel.dto.GtToolCriticalityRequestDTO;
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
@Repository(value = "GtToolCriticalityDAO")
@Transactional

public class GtToolCriticalityDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GtToolCriticality> getAssetCriticalityCode(List<String> businessUnits, GtToolCriticalityRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolCriticality.class);

        if (!StringHelper.isNullorEmpty(req.getToolCriticalityCode())) {
            if (req.getToolCriticalityCode().contains("%") || req.getToolCriticalityCode().contains("_")) {
                cr.add(Restrictions.like("toolCriticalityCode", req.getToolCriticalityCode()));
            } else {
                cr.add(Restrictions.eq("toolCriticalityCode", req.getToolCriticalityCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolCriticalityDesc())) {
            if (req.getToolCriticalityDesc().contains("%") || req.getToolCriticalityDesc().contains("_")) {
                cr.add(Restrictions.like("toolCriticalityDesc", req.getToolCriticalityDesc()));
            } else {
                cr.add(Restrictions.eq("toolCriticalityDesc", req.getToolCriticalityDesc()));
            }
        }
        
        if (req.getPriority()!=0) {
                cr.add(Restrictions.like("priority", req.getPriority()));
            }
        
        if(!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
           if("T".equals(req.getIsDefault())) {
            cr.add(Restrictions.eq("appliesToAm", "T"));
            } else if("F".equals(req.getIsDefault())) {
            cr.add(Restrictions.eq("appliesToAm", "F"));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        // RStaus & priority
        //  cr.add(Restrictions.eq("RStatus", req.getRStatus()));       
       cr.addOrder(Order.asc("toolCriticalityCode"));
       
        
        List<GtToolCriticality> list = cr.list();
        return list;

    }

    public GtToolCriticality getAssetCriticalityCode(String toolCriticalityCode,String rstatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolCriticality.class);
        cr.add(Restrictions.eq("toolCriticalityCode", toolCriticalityCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.in("RStatus", rstatus));
        GtToolCriticality response = (GtToolCriticality) cr.uniqueResult();
        return response;
    }
    
    public GtToolCriticality duplicateAssetCriticalityCode(String toolCriticalityCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolCriticality.class);
        cr.add(Restrictions.eq("toolCriticalityCode", toolCriticalityCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtToolCriticality response = (GtToolCriticality) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateAssetCriticalityCode(GtToolCriticality gtToolCriticality, Boolean isIsNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isIsNew) {
                session.save(gtToolCriticality);
            } else {
                session.update(gtToolCriticality);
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

    public void deleteAssetCriticalityCode(GtToolCriticality toolCriticality) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(toolCriticality);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
}
