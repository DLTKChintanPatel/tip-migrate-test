/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.dto.GtPreventMaintenanceRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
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
@Repository("GtPreventMaintenanceDAO")
@Transactional
public class GtPreventMaintenanceDAO {
    
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtPreventMaintenance> getGtPreventMaintenance(List<String> businessUnits, GtPreventMaintenanceRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtPreventMaintenance.class);

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("toolNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("toolNum", req.getToolNum()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getPmType())) {
            if (req.getPmType().contains("%") || req.getPmType().contains("_")) {
                cr.add(Restrictions.like("pmType", req.getPmType()));
            } else {
                cr.add(Restrictions.eq("pmType", req.getPmType()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getPmStatus())) {
            if (req.getPmStatus().contains("%") || req.getPmStatus().contains("_")) {
                cr.add(Restrictions.like("pmStatus", req.getPmStatus()));
            } else {
                cr.add(Restrictions.eq("pmStatus", req.getPmStatus()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getPmComplete())) {
            if (req.getPmComplete().contains("%") || req.getPmComplete().contains("_")) {
                cr.add(Restrictions.like("pmComplete", req.getPmComplete()));
            } else {
                cr.add(Restrictions.eq("pmComplete", req.getPmComplete()));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        List <GtPreventMaintenance> list = cr.list();
        

        return list;

    }
    
     public void saveOrUpdate(GtPreventMaintenance gtPreventMaintenance, boolean isNewRecord) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtPreventMaintenance);
            } else {
                session.update(gtPreventMaintenance);
            }
           
         /*   GtMasterHist gtMasterHist = new GtMasterHist();
                    
            
            PropertyHelper.copyProperties(gtPreventMaintenance, gtMasterHist);
            session.save(gtMasterHist);*/
            
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }
     
    public Boolean deleteGtPreventMaintenance(String businessUnit, String toolNum, String pmType) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM GT_PREVENT_MAINTENANCE WHERE BUSINESS_UNIT = :businessUnit AND TOOL_NUM = :toolNum AND PM_TYPE = :pmType");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("toolNum", toolNum);
        query.setParameter("pmType", pmType);
        query.executeUpdate();
        return true;
    }

}
  
