/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrDelivery;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */

@Repository(value = "SrDeliveryDAO")
@Transactional
public class SrDeliveryDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(SrDeliveryDAO.class);

     public SrDelivery getSrDelivery(String receverNum, long srReceiverId,
             String siteCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrDelivery.class);
        cr.add(Restrictions.eq("receiverNum", receverNum));
        cr.add(Restrictions.eq("srReceiverId", srReceiverId));
        if (!StringHelper.isNullorEmpty(siteCode)) {
            cr.add(Restrictions.eq("siteCode", siteCode));
        }
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        SrDelivery srDelivery = (SrDelivery) cr.uniqueResult();
        return srDelivery;
    }
        
    public void saveSrDelivery(SrDelivery srDelivery) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(srDelivery);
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
    
    public Boolean deleteSrDelivery(String receiverNum, String businessUnit) throws Exception {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("delete from SR_DELIVERY ");
        sql.append("where RECEIVER_NUM = :receiverNum ");
        sql.append(" and BUSINESS_UNIT = :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("receiverNum", receiverNum);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    } 
    
    
}
