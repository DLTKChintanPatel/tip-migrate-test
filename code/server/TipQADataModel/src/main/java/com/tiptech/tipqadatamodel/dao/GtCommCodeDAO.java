// LINT_TAG C2558C6B192E2F840BC29970369E9F5C8A5A451D6D50884DE304AD532EC5BA2F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCommCode;
import com.tiptech.tipqadatamodel.domain.GtToolCriticality;
import com.tiptech.tipqadatamodel.dto.GtCommCodeRequestDTO;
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
@Repository(value = "GtCommCodeDAO")
@Transactional
public class GtCommCodeDAO {
    
     @Autowired
    private SessionFactory sessionFactory;

    public List<GtCommCode> getProcedureCode(List<String> businessUnits, GtCommCodeRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolCriticality.class);

        if (!StringHelper.isNullorEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                cr.add(Restrictions.like("CommRefNum", req.getCommRefNum()));
            } else {
                cr.add(Restrictions.eq("CommRefNum", req.getCommRefNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCommDesc())) {
            if (req.getCommDesc().contains("%") || req.getCommDesc().contains("_")) {
                cr.add(Restrictions.like("CommDesc", req.getCommDesc()));
            } else {
                cr.add(Restrictions.eq("CommDesc", req.getCommDesc()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToCalibration())) {
            if (req.getAppliesToCalibration().contains("%") || req.getAppliesToCalibration().contains("_")) {
                cr.add(Restrictions.like("AppliesToCalibration", req.getAppliesToCalibration()));
            } else {
                cr.add(Restrictions.eq("AppliesToCalibration", req.getAppliesToCalibration()));
            }
        }
        
         if (!StringHelper.isNullorEmpty(req.getAppliesToPm())) {
            if (req.getAppliesToPm().contains("%") || req.getAppliesToPm().contains("_")) {
                cr.add(Restrictions.like("AppliesToPm", req.getAppliesToPm()));
            } else {
                cr.add(Restrictions.eq("AppliesToPm", req.getAppliesToPm()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        // RStaus & priority   
        //  cr.add(Restrictions.eq("RStatus", req.getRStatus()));       

        List<GtCommCode> list = cr.list();
        return list;

    }

    public GtCommCode getProcedureCode(String CommRefNum, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCode.class);
        cr.add(Restrictions.eq("CommRefNum", CommRefNum));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtCommCode response = (GtCommCode) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateProcedureCode(GtCommCode gtCommCode, Boolean isIsNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isIsNew) {
                session.save(gtCommCode);
            } else {
                session.update(gtCommCode);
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

    public void deleteProcedureCode(GtCommCode commcode) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(commcode);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

}
