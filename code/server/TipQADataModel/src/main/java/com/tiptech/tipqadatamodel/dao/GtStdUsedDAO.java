// LINT_TAG 708C9E83AD09D5235EE5837D4679057D9E164A13A5518DCCFD41C29F1389097A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtStdUsed;
import com.tiptech.tipqadatamodel.domain.GtStdUsedHist;
import com.tiptech.tipqadatamodel.dto.GtStdUsedRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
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
 @Repository("GtStdUsedDAO")
@Transactional
public class GtStdUsedDAO extends BaseDAO{
     @Autowired
    private SessionFactory sessionFactory;
    
     public List<GtStdUsed> getGtStdUsed(List<String> businessUnits, GtStdUsedRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStdUsed.class);

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("toolNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("toolNum", req.getToolNum()));
            }
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<GtStdUsed> list = cr.list();
        return list;
    
     }
     
      public GtStdUsed getGtStdUsed(String businessUnit, String toolNum, String stdToolNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStdUsed.class);
       
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("toolNum", toolNum));
        cr.add(Restrictions.eq("stdToolNum", stdToolNum));
    
        GtStdUsed gtStdUsed = (GtStdUsed) cr.uniqueResult();
        return gtStdUsed;
    }
      
       public void saveOrUpdate(GtStdUsed gtStdUsed, boolean isNewRecord) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtStdUsed);
            } else {
                 session.update(gtStdUsed);
            }
           String[] excluded = {"gtStdUsedHistPk"};
           GtStdUsedHist gtStdUsedHist = new  GtStdUsedHist() ;         
           PropertyHelper.copyProperties(gtStdUsed, gtStdUsedHist);
            session.save(gtStdUsedHist);
            
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }
       
    public Boolean deleteGtStdUsed(String businessUnit, String toolNum, String stdToolNum) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM GT_STD_USED WHERE BUSINESS_UNIT = :businessUnit AND TOOL_NUM = :toolNum AND STD_TOOL_NUM = :stdToolNum");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("toolNum", toolNum);
        query.setParameter("stdToolNum", stdToolNum);
        query.executeUpdate();
        return true;
    }   
    
}
