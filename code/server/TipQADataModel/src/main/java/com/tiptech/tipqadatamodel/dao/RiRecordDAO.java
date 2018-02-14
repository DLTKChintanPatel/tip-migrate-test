/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.NcSQMListDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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
 * @author Anand
 */
@Repository(value = "RiRecordDAO")
@Transactional
public class RiRecordDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(RiRecordDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public  List<RiRecord> querySiRecords(List<String> suppliers, String businessUnit, QueryOptionsDTO qOptions) {
        List<RiRecord> siRecords;
        
        if ( suppliers == null || suppliers.size() == 0 ) {
            siRecords = new ArrayList<>();
            return siRecords;
        }
        
        StringBuffer sb = new StringBuffer(8192);
        sb.append("SELECT DISTINCT RI_RECORD.* \n");  // 0-2
        sb.append("FROM RI_RECORD \n");
        for ( String join : qOptions.getJoins() ) {
            sb.append(join);
            sb.append("\n");
        }
        sb.append("WHERE RI_RECORD.BUSINESS_UNIT = :busUnit \n");
        sb.append("AND RI_RECORD.INSP_ORIGIN = 'S' \n");
        sb.append("AND RI_RECORD.R_STATUS = 'A' \n");
        sb.append("AND RI_RECORD.SUPPLIER in (:supplier) \n");
        for ( String crit : qOptions.getCriteria() ) {
            sb.append(crit);
            sb.append("\n");
        }
        sb.append("ORDER BY RI_RECORD.RISN");
        logger.debug(sb.toString());
        
        // set parameters
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString()).addEntity(RiRecord.class);
        if ((suppliers != null) && !suppliers.isEmpty()){
          query.setParameterList("supplier", suppliers);
        }
        query.setParameter("busUnit", businessUnit);
        Map<String, List> vars = qOptions.getLists();
        for ( String key : vars.keySet() ) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for ( String key : dates.keySet() ) {
            query.setParameter(key, dates.get(key));
        }
        
        // execute query
        siRecords = (List<RiRecord>) query.list();
        
        return siRecords; 
    }
    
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
    
    public  List<RiRecord> getSiRecordsbyPo(String poNumber){
      List<RiRecord> siRecords = new ArrayList<>();
      if (poNumber != null) {
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(RiRecord.class);
      cr.add(Restrictions.eq("poNumber", poNumber));
      siRecords = (List<RiRecord>)cr.list();
     } 
      return siRecords;
    }
    
    public  RiRecord getSiRecordByRisn(long risn,String businessUnit,String supplier){
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(RiRecord.class);
      cr.add(Restrictions.eq("risn", risn));
      cr.add(Restrictions.eq("businessUnit", businessUnit));
      if(!isNullorEmpty(supplier)){
          cr.add(Restrictions.eq("supplier", supplier));
      }
      cr.add(Restrictions.eq("inspOrigin", "S"));
      cr.add(Restrictions.eq("RStatus", "A"));
      RiRecord siRecord = (RiRecord) cr.uniqueResult();
      return siRecord;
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
