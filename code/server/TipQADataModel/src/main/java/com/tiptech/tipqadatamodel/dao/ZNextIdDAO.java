/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.ZNextIdResultDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author jmc
 */

@Repository(value = "ZNextIdDAO")
@Transactional

public class ZNextIdDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    public ZNextIdResultDTO getZNextId(String tableName, String fieldName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ZNextId.class);
        cr.add(Restrictions.eq("tableName", tableName));
        cr.add(Restrictions.eq("fieldName", fieldName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        ZNextId vendor = (ZNextId) cr.uniqueResult();
        
        ZNextIdResultDTO result = new ZNextIdResultDTO();
        BeanUtils.copyProperties(vendor, result);
        
        if ( vendor.getTableName().length()>0){
            result.setSuccess(Boolean.TRUE);
        } else {
            result.setSuccess(Boolean.FALSE);
        }
        return result;
    }
    
        public Boolean saveDmDocument(ZNextId smRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(smRecord); 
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

}


