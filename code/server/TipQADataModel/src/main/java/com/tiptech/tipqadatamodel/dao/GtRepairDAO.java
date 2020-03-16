// LINT_TAG 847431376C76FAC3236DDC4B86F9680856F3943C2D010C67F96834B10EE0DEC5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtRepair;
import com.tiptech.tipqadatamodel.domain.GtRepairExt;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtRepairRequestDTO;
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
@Repository(value = "GtRepairDAO")
@Transactional
public class GtRepairDAO extends BaseDAO{
     @Autowired
    private SessionFactory sessionFactory;

    public List<GtRepair> getToolRepair(List<String> businessUnits, GtRepairRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepair.class);

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("toolNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("toolNum", req.getToolNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairHrs())) {
            if (req.getRepairHrs().contains("%") || req.getRepairHrs().contains("_")) {
                cr.add(Restrictions.like("repairHrs", req.getRepairHrs()));
            } else {
                cr.add(Restrictions.eq("repairHrs", req.getRepairHrs()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairCode())) {
            if (req.getRepairCode().contains("%") || req.getRepairCode().contains("_")) {
                cr.add(Restrictions.like("repairCode", req.getRepairCode()));
            } else {
                cr.add(Restrictions.eq("repairCode", req.getRepairCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLoginid())) {
            if (req.getLoginid().contains("%") || req.getLoginid().contains("_")) {
                cr.add(Restrictions.like("loginid", req.getLoginid()));
            } else {
                cr.add(Restrictions.eq("loginid", req.getLoginid()));
            }
        }
         if (!StringHelper.isNullorEmpty(req.getRepairedBy())) {
            if (req.getRepairedBy().contains("%") || req.getRepairedBy().contains("_")) {
                cr.add(Restrictions.like("repairedBy", req.getRepairedBy()));
            } else {
                cr.add(Restrictions.eq("repairedBy", req.getRepairedBy()));
            }
        }
        
        if (req.getRepairSn()!=0) {
                cr.add(Restrictions.like("repairSn", req.getRepairSn()));
            }

        if (req.getNcsn()!= null) {
            cr.add(Restrictions.like("ncsn", req.getNcsn()));
        }

        if (req.getRepairStartDate()!= null) {
            cr.add(Restrictions.eq("repairStartDate", req.getRepairStartDate()));
        }

        if (req.getRepairEndDate()!= null) {
            cr.add(Restrictions.eq("repairEndDate", req.getRepairEndDate()));
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        
         if (!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            if (req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")) {
                cr.add(Restrictions.like("workOrder", req.getWorkOrder()));
            } else {
                cr.add(Restrictions.eq("workOrder", req.getWorkOrder()));
            }
        }
          if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                cr.add(Restrictions.like("gtype", req.getGtype()));
            } else {
                cr.add(Restrictions.eq("gtype", req.getGtype()));
            }
        }
        
          if (!StringHelper.isNullorEmpty(req.getPurchaseOrder())) {
            if (req.getPurchaseOrder().contains("%") || req.getPurchaseOrder().contains("_")) {
                cr.add(Restrictions.like("purchaseOrder", req.getPurchaseOrder()));
            } else {
                cr.add(Restrictions.eq("purchaseOrder", req.getPurchaseOrder()));
            }
        }

          if (!StringHelper.isNullorEmpty(req.getNcRequired())) {
            if (req.getNcRequired().contains("%") || req.getNcRequired().contains("_")) {
                cr.add(Restrictions.like("ncRequired", req.getNcRequired()));
            } else {
                cr.add(Restrictions.eq("ncRequired", req.getNcRequired()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getReplaceAction())) {
            cr.add(Restrictions.eq("replaceAction", req.getReplaceAction()));
        }
            
        if (!StringHelper.isNullorEmpty(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        }
        
           
        
        List<GtRepair> list = cr.list();
        return list;

    }
    
    public GtRepair getToolRepair(String toolNum, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepair.class);
        cr.add(Restrictions.eq("toolNum", toolNum));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtRepair response = (GtRepair) cr.uniqueResult();
        return response;
    }
    
    public GtRepair getToolRepair(long repairSn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepair.class);
        cr.add(Restrictions.eq("repairSn", repairSn));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtRepair response = (GtRepair) cr.uniqueResult();
        return response;
    }
    
    public GtRepairExt getToolExt(long repairSn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepairExt.class);
        cr.add(Restrictions.eq("repairSn", repairSn));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtRepairExt response = (GtRepairExt) cr.uniqueResult();
        return response;
    }
    
    /*public GtRepair duplicateToolRepair(String toolCriticalityCode, List<String> businessUnits) {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepair.class);
        cr.add(Restrictions.eq("toolCriticalityCode", toolCriticalityCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtRepair response = (GtRepair) cr.uniqueResult();
        return response;
    }*/

    public long saveOrUpdateToolRepair(GtRepair gtRepair, Boolean isIsNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId zNextIdNonconform = null;
        if(gtRepair.getRepairSn()== 0 && isIsNew){
            zNextIdNonconform = getNext("GT_REPAIR", gtRepair.getBusinessUnit(), "REPAIR_SN");
            gtRepair.setRepairSn(zNextIdNonconform.getNextId());
        }
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isIsNew) {
                session.save(gtRepair);
            } else {
                session.update(gtRepair);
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
        return gtRepair.getRepairSn();
    }

    public void deleteAssetCriticalityCode(GtRepair repair) {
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
