/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.dto.GTransactLogRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author CSD5600
 */
@Repository(value = "GTransactLogDAO")
@Transactional
public class GTransactLogDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
        public List<GTransactLog> getOutTransactions (List<String> businessUnits, GTransactLogRequestDTO req) {

        Session session=sessionFactory.getCurrentSession();
            System.out.println("session is created "+session);
       
            Criteria cr = session.createCriteria(GTransactLog.class);
            
            if (req.getTransactId()!=0) {
                cr.add(Restrictions.like("transactId", req.getTransactId()));
            }
            
            if (req.getTransactDate() !=null) {
                cr.add(Restrictions.like("transactDate", req.getTransactDate()));
                
            }
                
              if (!StringHelper.isNullorEmpty(req.getLoginId())) {
            if (req.getLoginId().contains("%") || req.getLoginId().contains("_")) {
                cr.add(Restrictions.like("loginId", req.getLoginId()));
            } else {
                cr.add(Restrictions.eq("loginId", req.getLoginId()));
            }
        }
             
//            if (!StringHelper.isNullorEmpty(req.getRequest()))) {
//            if (req.getRequest().contains("%") || req.getRequest().contains("_")) {
//                cr.add(Restrictions.like("request", req.getRequest()));
//            } else {
//                cr.add(Restrictions.eq("request", req.getRequest()));
//            }
//        }
         
            
//            if (req.getRequest() !=null) {
//                cr.add(Restrictions.like("request", req.getRequest()));
//            }
//            
//            if (req.getResponse() !=null) {
//                cr.add(Restrictions.like("response", req.getResponse()));
//            }
//            
           
             
              if (!StringHelper.isNullorEmpty(req.getOperation())) {
            if (req.getOperation().contains("%") || req.getOperation().contains("_")) {
                cr.add(Restrictions.like("operation", req.getOperation()));
            } else {
                cr.add(Restrictions.eq("operation", req.getOperation()));
            }
        }
             
                       
              if (!StringHelper.isNullorEmpty(req.getUserType())) {
            if (req.getUserType().contains("%") || req.getUserType().contains("_")) {
                cr.add(Restrictions.like("userType", req.getUserType()));
            } else {
                cr.add(Restrictions.eq("userType", req.getUserType()));
            }
        }
            
          
               
             if (!StringHelper.isNullorEmpty(req.getSourceKey())) {
            if (req.getSourceKey().contains("%") || req.getSourceKey().contains("_")) {
                cr.add(Restrictions.like("sourceKey", req.getSourceKey()));
            } else {
                cr.add(Restrictions.eq("sourceKey", req.getSourceKey()));
            }
        }
        
         cr.add(Restrictions.in("businessUnit", businessUnits));
            
           List<GTransactLog> list =cr.list();
          System.out.println("list is geteting from db"+list);
        return list;
    
}
        
        public List<GTransactLog> getGTransactLog(String LoginId,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTransactLog.class);
        String fromDate="7-FEB-2019";
        String toDate="13-FEB-2019";
       // String query = "Select * from G_TRANSACT_LOG where TRANSACT_DATE between"+fromDate+" AND "+ toDate;
        String query = "Select * from G_TRANSACT_LOG where TRANSACT_DATE between '7-FEB-2019' AND '13-FEB-2019'";
        //cr.add(Restrictions.eq("deptNum", DeptNum));
        cr.add(Restrictions.eq("loginId", LoginId));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GTransactLog response = (GTransactLog) cr.uniqueResult();
        return (List<GTransactLog>) response;
    }
        
}