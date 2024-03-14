// LINT_TAG 212477A7F432798A547605135A4456D2600A61F6349794E87F66F93EEED87D2A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrDelivery;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author mob
 */

@Repository(value = "SrDeliveryDAO")
@Transactional
public class SrDeliveryDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(SrDeliveryDAO.class);

    public SrDelivery getSrDelivery(String receverNum, long srReceiverId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receverNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "srReceiverId", srReceiverId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        SrDelivery srDelivery = querySingle(session, SrDelivery.class, conditions);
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
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("receiverNum", receiverNum);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    } 
    
    
}
