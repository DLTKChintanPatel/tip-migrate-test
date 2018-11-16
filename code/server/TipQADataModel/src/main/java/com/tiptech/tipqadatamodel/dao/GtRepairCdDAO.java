// LINT_TAG 2DB2E469FCAC44E5AAEE30B84EB84F831B592DD2F6CD080CB0C1B643BE04A9E3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCategory;
import com.tiptech.tipqadatamodel.domain.GtRepairCd;
import com.tiptech.tipqadatamodel.dto.GtRepairCdRequestDTO;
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
@Repository(value = "GtRepairCdDAO")
@Transactional
public class GtRepairCdDAO {
    
     @Autowired
    private SessionFactory sessionFactory;

    public List<GtRepairCd> getRepair(List<String> businessUnits, GtRepairCdRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepairCd.class);
        if (!StringHelper.isNullorEmpty(req.getRepairCode())) {
            if (req.getRepairCode().contains("%") || req.getRepairCode().contains("_")) {
                cr.add(Restrictions.like("RepairCode", req.getRepairCode()));
            } else {
                cr.add(Restrictions.eq("RepairCode", req.getRepairCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairDesc())) {
            if (req.getRepairDesc().contains("%") || req.getRepairDesc().contains("_")) {
                cr.add(Restrictions.like("RepairDesc", req.getRepairDesc()));
            } else {
                cr.add(Restrictions.eq("RepairDesc", req.getRepairDesc()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GtRepairCd> list = cr.list();
        return list;

    }

    public GtRepairCd getRepair(String RepairCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCategory.class);
        cr.add(Restrictions.eq("RepairCode", RepairCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        GtRepairCd response = (GtRepairCd) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateRepair(GtRepairCd gtRepairCd, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtRepairCd);
            } else {
                session.update(gtRepairCd);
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

    public void deleteRepair(GtRepairCd repair) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(repair);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
}
