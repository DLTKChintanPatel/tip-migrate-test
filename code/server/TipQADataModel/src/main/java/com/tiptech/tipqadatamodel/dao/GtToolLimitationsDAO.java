// LINT_TAG 6B6581743866E6CA55519A9F57573E388A02A187F4E8FCE0A2420FCC3A858088
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtToolLimitations;
import com.tiptech.tipqadatamodel.dto.AssetLimitationRequestDTO;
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
@Repository(value = "GtToolLimitationsDAO")
@Transactional
public class GtToolLimitationsDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GtToolLimitations> getAssetLimitation(List<String> businessUnits, AssetLimitationRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolLimitations.class);
        if (!StringHelper.isNullorEmpty(req.getToolLimitationCode())) {
            if (req.getToolLimitationCode().contains("%") || req.getToolLimitationCode().contains("_")) {
                cr.add(Restrictions.like("toolLimitationCode", req.getToolLimitationCode()));
            } else {
                cr.add(Restrictions.eq("toolLimitationCode", req.getToolLimitationCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolLimitationDesc())) {
            if (req.getToolLimitationDesc().contains("%") || req.getToolLimitationDesc().contains("_")) {
                cr.add(Restrictions.like("toolLimitationDesc", req.getToolLimitationDesc()));
            } else {
                cr.add(Restrictions.eq("toolLimitationDesc", req.getToolLimitationDesc()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
         if(!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }//cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GtToolLimitations> list = cr.list();
        return list;

    }

    public GtToolLimitations getAssetLimitation(String toolLimitationCode,String rstatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolLimitations.class);
        cr.add(Restrictions.eq("toolLimitationCode", toolLimitationCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus",rstatus ));
        GtToolLimitations response = (GtToolLimitations) cr.uniqueResult();
        return response;
    }
    
     public GtToolLimitations duplicateAssetLimitation(String toolLimitationCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolLimitations.class);
        cr.add(Restrictions.eq("toolLimitationCode", toolLimitationCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtToolLimitations response = (GtToolLimitations) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateAssetLimitation(GtToolLimitations gtToolLimitations, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtToolLimitations);
            } else {
                session.update(gtToolLimitations);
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

    public void deleteAssetLimitation(GtToolLimitations toolLimitations) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(toolLimitations);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
}
