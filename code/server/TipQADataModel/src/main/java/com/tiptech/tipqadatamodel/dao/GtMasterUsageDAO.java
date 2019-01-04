/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.dto.GtMasterUsageRequestDTO;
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
@Repository("GtMasterUsageDAO")
@Transactional
public class GtMasterUsageDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtMasterUsage> getGtMasterUsage(List<String> businessUnits, GtMasterUsageRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtMasterUsage.class);

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("toolNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("toolNum", req.getToolNum()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getModule())) {
            if (req.getModule().contains("%") || req.getModule().contains("_")) {
                cr.add(Restrictions.like("module", req.getModule()));
            } else {
                cr.add(Restrictions.eq("module", req.getModule()));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));

        if (req.getGtUsageSn() != 0) {
            cr.add(Restrictions.eq("gtUsageSn", req.getGtUsageSn()));
        }

        List<GtMasterUsage> list = cr.list();

        return list;

    }

    public GtMasterUsage getGtMasterUsage(List<String> businessUnits, String toolNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtMasterUsage.class);

        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.like("toolNum", toolNum));

        GtMasterUsage gtMasterUsage = (GtMasterUsage) cr.uniqueResult();
        return gtMasterUsage;
    }

    public void saveOrUpdate(GtMasterUsage gtMasterUsage, boolean isNewRecord) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtMasterUsage);
            } else {
                session.update(gtMasterUsage);
            }
           
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }

    
}
