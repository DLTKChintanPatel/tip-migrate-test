// LINT_TAG 191B0358F0A6667C525B94E3BA89D1F4AC250B46542D9D2FF45F6FD7B7F44439
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */

@Repository(value = "SrReceiverDAO")
@Transactional
public class SrReceiverDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(SrReceiverDAO.class);

    public SrReceiver getSrReceiver(long srReceiverId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SrReceiver> criteria = builder.createQuery(SrReceiver.class);
        Root<SrReceiver> root = criteria.from(SrReceiver.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("srReceiverId"), srReceiverId));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.desc(root.get("srReceiverId")));
        List<SrReceiver> srReceivers = (List<SrReceiver>)session.createQuery(criteria).getResultList();
        if(srReceivers.size() > 0) {
            return srReceivers.get(0);
        } else {
            return null;
        }
    }
    
    public List<SrReceiver> getSrReceiverList(String receiverNum, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SrReceiver> criteria = builder.createQuery(SrReceiver.class);
        Root<SrReceiver> root = criteria.from(SrReceiver.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("receiverNum"), receiverNum));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("srReceiverId")));
        List<SrReceiver> srReceivers = (List<SrReceiver>)session.createQuery(criteria).getResultList();
        if(!isNull(srReceivers)) {
            return srReceivers;
        } else {
            return new ArrayList<>();
        }
    }
        
    public void updateSaveSrReceiver(SrReceiver srReceiver, boolean isNew) throws Exception {
        Transaction tx = null;
        if(srReceiver.getSrReceiverId() == 0 && isNew) {
            ZNextId zNextIdSrReceiver = null;
            zNextIdSrReceiver = getNext("SR_RECEIVER", srReceiver.getBusinessUnit(), "SR_RECEIVER_ID");
            srReceiver.setSrReceiverId(zNextIdSrReceiver.getNextId());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.save(srReceiver);
            } else {
                session.update(srReceiver);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
//    public Boolean deleteSrReceiver(String receiverNum, String businessUnit) throws Exception {
//        StringBuilder sql = new StringBuilder(2048);
//        sql.append("delete from SR_DELIVERY ");
//        sql.append("where RECEIVER_NUM = :receiverNum ");
//        sql.append(" and BUSINESS_UNIT = :businessUnit");
//        Session session = sessionFactory.getCurrentSession();
//        SQLQuery query = session.createSQLQuery(sql.toString());
//        query.setParameter("receiverNum", receiverNum);
//        query.setParameter("businessUnit", businessUnit);
//        query.executeUpdate();
//        return true;
//    } 
    
    
}
