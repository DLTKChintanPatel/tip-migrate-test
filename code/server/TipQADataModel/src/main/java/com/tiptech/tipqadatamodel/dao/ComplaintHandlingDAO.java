// LINT_TAG AF4B923F6E37DA9E66801110E3B49902E7203602F160C54A963D726B2ED7C549
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChAging;
import com.tiptech.tipqadatamodel.domain.ChAppr;
import com.tiptech.tipqadatamodel.domain.ChCca;
import com.tiptech.tipqadatamodel.domain.ChClosure;
import com.tiptech.tipqadatamodel.domain.ChComplaint;
import com.tiptech.tipqadatamodel.domain.ChEvaluation;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChIdentificationAudit;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChSerialMaster;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.lang.reflect.InvocationTargetException;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ComplaintHandlingDAO")
@Transactional
public class ComplaintHandlingDAO extends BaseDAO {
    
    
    public ChIdentification getChRecord(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChIdentification> criteria = builder.createQuery(ChIdentification.class);
        Root<ChIdentification> root = criteria.from(ChIdentification.class);
        criteria.select(root).where(
                builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        ChIdentification chRecord = session.createQuery(criteria).uniqueResult();
        return chRecord;
    }    
    
    public ChIdentification getChRecord(String chnumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChIdentification> criteria = builder.createQuery(ChIdentification.class);
        Root<ChIdentification> root = criteria.from(ChIdentification.class);
        criteria.select(root).where(
                builder.equal(root.get("chnumber"), chnumber),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        ChIdentification chRecord = session.createQuery(criteria).uniqueResult();
        return chRecord;
    }
    
        
//        List<ChComplaint> chComplaints;
//        List<ChEvaluation> chEvaluations;
//        List<ChCca> chCca;
//        List<ChAppr> chApprovals;
//        List<ChClosure> chClosures;
//        List<ChSerialMaster> serialMaster;
        
    public List<ChProduct> getChProducts(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChProduct> criteria = builder.createQuery(ChProduct.class);
        Root<ChProduct> root = criteria.from(ChProduct.class);
        criteria.select(root).where(
                builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        List<ChProduct> chProducts = session.createQuery(criteria).getResultList();
        return chProducts;
    }
    
    public List<ChComplaint> getChComplaints(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChComplaint> criteria = builder.createQuery(ChComplaint.class);
        Root<ChComplaint> root = criteria.from(ChComplaint.class);
        criteria.select(root).where(
                builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        List<ChComplaint> chComplaints = session.createQuery(criteria).getResultList();
        return chComplaints;
    }
    
    public List<ChEvaluation> getChEvaluations(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEvaluation> criteria = builder.createQuery(ChEvaluation.class);
        Root<ChEvaluation> root = criteria.from(ChEvaluation.class);
        criteria.select(root).where(
                builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        List<ChEvaluation> chEvaluations = session.createQuery(criteria).getResultList();
        return chEvaluations;
    }
    
    public List<ChCca> getChCauseCorrectiveActions(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCca> criteria = builder.createQuery(ChCca.class);
        Root<ChCca> root = criteria.from(ChCca.class);
        criteria.select(root).where(
                builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        List<ChCca> chCauseCorrectiveActions = session.createQuery(criteria).getResultList();
        return chCauseCorrectiveActions;
    }
    
    public List<ChAppr> getChApprovals(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChAppr> criteria = builder.createQuery(ChAppr.class);
        Root<ChAppr> root = criteria.from(ChAppr.class);
        criteria.select(root).where(
                builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
//        criteria.addOrder(Order.asc("asmntOrder"));
        List<ChAppr> chApprovals = session.createQuery(criteria).getResultList();
        return chApprovals;
    }
    
    public List<ChClosure> getChClosures(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChClosure> criteria = builder.createQuery(ChClosure.class);
        Root<ChClosure> root = criteria.from(ChClosure.class);
        criteria.select(root).where(
                builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        List<ChClosure> chClosures = session.createQuery(criteria).getResultList();
        return chClosures;
    }
    
    public List<ChSerialMaster> getChSerialMaster(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSerialMaster> criteria = builder.createQuery(ChSerialMaster.class);
        Root<ChSerialMaster> root = criteria.from(ChSerialMaster.class);
        criteria.select(root).where(
                builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        List<ChSerialMaster> serialMaster = session.createQuery(criteria).getResultList();
        return serialMaster;
    }
    
    public void saveChRecord(ChIdentification chRecord) throws IllegalAccessException, InvocationTargetException {
        writeNonconformance(chRecord, true);
    }

    public void updateChRecord(ChIdentification chRecord) throws IllegalAccessException, InvocationTargetException {
        writeNonconformance(chRecord, false);
    }
    
    private void writeNonconformance(ChIdentification chRecord, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        ZNextId zNextIdChRecord = null;

        if(isNewRecord) {
            zNextIdChRecord = getNext("CH_IDENTIFICATION", chRecord.getBusinessUnit(), "CHSN");
            chRecord.setChsn(zNextIdChRecord.getNextId());

            String ncNumber = chRecord.getChType() + getPaddedChsn(chRecord.getChsn());
            chRecord.setChnumber(ncNumber);
        }

        ChIdentificationAudit chRecordHist = new ChIdentificationAudit();

        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            if (isNewRecord) {
                session.save(chRecord);
            } else {
                session.update(chRecord);
            }

            BeanUtils.copyProperties(chRecord, chRecordHist);
            session.save(chRecordHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    private String getPaddedChsn(long aChsn) {
        String chsn = String.valueOf(aChsn);

        String paddedChsn = "00000000".substring(chsn.length()) + chsn;

        return paddedChsn;
    }
    
     public ChSerialMaster getChSerialMaster(long chsn, String serialNumber, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSerialMaster> criteria = builder.createQuery(ChSerialMaster.class);
        Root<ChSerialMaster> root = criteria.from(ChSerialMaster.class);
        criteria.select(root).where(
                builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("sn"), serialNumber),
                builder.equal(root.get("businessUnit"), aBusinessUnit)
        );
        ChSerialMaster chRecord = session.createQuery(criteria).uniqueResult();
        return chRecord;
    }
     
    public void saveChSerialMaster(ChSerialMaster chSerialMaster) throws IllegalAccessException, InvocationTargetException {
        writeChSerialMaster(chSerialMaster, true);
    }

    public void updateChSerialMaster(ChSerialMaster chSerialMaster) throws IllegalAccessException, InvocationTargetException {
        writeChSerialMaster(chSerialMaster, false);
    }

    private void writeChSerialMaster(ChSerialMaster chSerialMaster, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        try {
            tx.setTimeout(10000);
            if(isNewRecord) {
                session.save(chSerialMaster);
            } else {
                session.update(chSerialMaster);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public List<ChAging> getActionHistory(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChAging> criteria = builder.createQuery(ChAging.class);
        Root<ChAging> root = criteria.from(ChAging.class);
        criteria.select(root).where(
                builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
//        criteria.orderBy(Order.asc("actionDate"));
        List<ChAging> actionHistory = session.createQuery(criteria).getResultList();
        return actionHistory;
    }
    
    public List<ChType> getChTypesToCreate(List<String> chTypesToCreate, List<String> businessUnitList) throws Exception {
        List<ChType> chTypes = null;
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ChType.class);
        cr.add(Restrictions.in("typeCode", chTypesToCreate));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.addOrder(Order.asc("typeCode"));
        cr.addOrder(Order.asc("typeOrder"));
        chTypes = cr.list();
        return chTypes;
    }
    
}
