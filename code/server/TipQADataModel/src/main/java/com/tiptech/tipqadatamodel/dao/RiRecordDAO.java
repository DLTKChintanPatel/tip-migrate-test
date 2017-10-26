/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.util.ArrayList;
import java.util.List;
import org.apache.commons.beanutils.BeanUtils;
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
 * @author Anand
 */
@Repository(value = "RiRecordDAO")
@Transactional
public class RiRecordDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public  List<RiRecord> getSiRecords(String businessUnit,List<String> suppliers){
      
      List<RiRecord> siRecords = new ArrayList<>();
      if (suppliers != null && !suppliers.isEmpty() && businessUnit != null) {
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(RiRecord.class);
      cr.add(Restrictions.eq("businessUnit", businessUnit));
      cr.add(Restrictions.in("supplier", suppliers));
      cr.add(Restrictions.eq("inspOrigin", "S"));
      cr.add(Restrictions.eq("RStatus", "A"));
      siRecords = (List<RiRecord>)cr.list();
     } 
      return siRecords;
    }
     
    public  RiRecord getSiRecordByRisn(long risn,String businessUnit,String supplier){
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(RiRecord.class);
      cr.add(Restrictions.eq("risn", risn));
      cr.add(Restrictions.eq("businessUnit", businessUnit));
      cr.add(Restrictions.eq("supplier", supplier));
      cr.add(Restrictions.eq("inspOrigin", "S"));
      cr.add(Restrictions.eq("RStatus", "A"));
      RiRecord siRecords = (RiRecord) cr.uniqueResult();
      return siRecords;
    }
     
     
    public Boolean createSIRecord(RiRecord siRecord) throws Exception{
        Transaction tx = null;
         ZNextId zNextIdNonconform = null;
            zNextIdNonconform = getNext("RI_RECORD", siRecord.getBusinessUnit(), "RISN");   
            siRecord.setRisn(zNextIdNonconform.getNextId());
            siRecord.setReceiverNum("SRC" + siRecord.getRisn());
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            RiRecordAudit riRecordAudit = new RiRecordAudit();
            BeanUtils.copyProperties(riRecordAudit, siRecord);
            session.saveOrUpdate(siRecord); 
            session.save(riRecordAudit);
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }

    public void UpdateSIRecord(RiRecord siRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            RiRecordAudit riRecordAudit = new RiRecordAudit();
            BeanUtils.copyProperties(riRecordAudit, siRecord);
            session.saveOrUpdate(siRecord); 
            session.save(riRecordAudit);
            tx.commit(); 
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
}
