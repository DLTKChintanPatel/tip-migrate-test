// LINT_TAG B9FD1C3D8389D345B0FDB8431FA62B368AAFBDFD4449C930C5B89C42936D8312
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

    public List<SrReceiver> getSrReceiverByHostOrderNumber(String hostOrderNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrReceiver.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("hostOrderNumber", hostOrderNumber));
        return (List<SrReceiver>)cr.list();
    }

    public SrReceiver getSrReciverRecord(String receiverNum, Long shipmentNum, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrReceiver.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("receiverNum",receiverNum));
        if(shipmentNum != null){
            cr.add(Restrictions.eq("shipmentNum", shipmentNum));
        } else {
            cr.add(Restrictions.isNull("shipmentNum"));
        }
        return (SrReceiver) cr.uniqueResult();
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
    public void updateSrReceiverRecordWithReceiptNum(String receiptNum, String receiverNum, String businessUnit) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        StringBuilder sql = new StringBuilder(1024);
        sql.append("UPDATE  SR_RECEIVER ");
        sql.append(" SET RECEIVER_NUM = :receiverNum ");
        sql.append("  WHERE  RECEIVER_NUM LIKE :receiptNum ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");
        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameter("receiverNum", receiverNum);
            query.setParameter("receiptNum", receiptNum+"-%");
            query.setParameter("businessUnit", businessUnit);
            query.executeUpdate();
            tx.commit();
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            throw e;
        }
        finally{
            session.close();
        }
    }

    public SrReceiver getSrReceiverByPk(long srReceiverPk) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrReceiver.class);
        cr.add(Restrictions.eq("srReceiverPk", srReceiverPk));
        return (SrReceiver) cr.uniqueResult();
    }


    public List<SrReceiver> getSrReceiverListOrderByLotQty(String receiverNum, String businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SrReceiver> criteria = builder.createQuery(SrReceiver.class);
        Root<SrReceiver> root = criteria.from(SrReceiver.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("receiverNum"), receiverNum));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("lotQty")));
        List<SrReceiver> srReceivers = (List<SrReceiver>)session.createQuery(criteria).getResultList();
        if(!isNull(srReceivers)) {
            for(SrReceiver srReceiver : srReceivers) {
                session.detach(srReceiver);
            }
            return srReceivers;
        } else {
            return new ArrayList<>();
        }
    }

}
