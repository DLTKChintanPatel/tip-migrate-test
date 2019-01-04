// LINT_TAG 26C02AF1BBDF0FADFD234AF9BC068B041BBEBC554E0A2509DE162F145E70ACAC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChAging;
import com.tiptech.tipqadatamodel.domain.ChAppr;
import com.tiptech.tipqadatamodel.domain.ChClosure;
import com.tiptech.tipqadatamodel.domain.ChCca;
import com.tiptech.tipqadatamodel.domain.ChCcaAudit;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChIdentificationAudit;
import com.tiptech.tipqadatamodel.domain.ChComplaint;
import com.tiptech.tipqadatamodel.domain.ChComplaintAudit;
import com.tiptech.tipqadatamodel.domain.ChEvaluation;
import com.tiptech.tipqadatamodel.domain.ChEvaluationAudit;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChProductAudit;
import com.tiptech.tipqadatamodel.domain.ChSerialMaster;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.lang.reflect.InvocationTargetException;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ComplaintHandlingDAO")
@Transactional
public class ComplaintHandlingDAO extends BaseDAO {
    
    @Autowired
    private MemosDAO memosDAO;
    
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
    
    public void saveChProduct(ChProduct chProduct, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChProduct(chProduct, memoText, true);
    }

    public void updateChProduct(ChProduct chProduct, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChProduct(chProduct, memoText, false);
    }

    private void writeChProduct(ChProduct chProduct, String memoText, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        ChProductAudit chProductHist = new ChProductAudit();

        try {
            long tempMtsn;
            long mtsn;

            tempMtsn = (chProduct.getProductMtsn()== null) ? 0 : chProduct.getProductMtsn();
            if("T".equals(chProduct.getIsTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", memoText, chProduct.getBusinessUnit(), tempMtsn);
            } else {
                mtsn = tempMtsn;
            }
            chProduct.setProductMtsn(mtsn);

            if(isNewRecord) {
                session.save(chProduct);
            } else {
                session.update(chProduct);
            }

            BeanUtils.copyProperties(chProduct, chProductHist);
            session.save(chProductHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void saveChComplaint(ChComplaint chComplaint, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChComplaint(chComplaint, memoText, true);
    }

    public void updateChComplaint(ChComplaint chComplaint, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChComplaint(chComplaint, memoText, false);
    }

    private void writeChComplaint(ChComplaint chComplaint, String memoText, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        ChComplaintAudit chComplaintHist = new ChComplaintAudit();

        try {
            long tempMtsn;
            long mtsn;

            tempMtsn = (chComplaint.getEventProbMtsn()== null) ? 0 : chComplaint.getEventProbMtsn();
            if("T".equals(chComplaint.getIsTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", memoText, chComplaint.getBusinessUnit(), tempMtsn);
            } else {
                mtsn = tempMtsn;
            }
            chComplaint.setEventProbMtsn(mtsn);

            if(isNewRecord) {
                session.save(chComplaint);
            } else {
                session.update(chComplaint);
            }

            BeanUtils.copyProperties(chComplaint, chComplaintHist);
            session.save(chComplaintHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void saveChEvaluation(ChEvaluation chEvaluation, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChEvaluation(chEvaluation, memoText, true);
    }

    public void updateChEvaluation(ChEvaluation chEvaluation, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChEvaluation(chEvaluation, memoText, false);
    }

    private void writeChEvaluation(ChEvaluation chEvaluation, String memoText, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        ChEvaluationAudit chEvaluationHist = new ChEvaluationAudit();

        try {
            long tempMtsn;
            long mtsn;

            tempMtsn = (chEvaluation.getEvaluationMtsn()== null) ? 0 : chEvaluation.getEvaluationMtsn();
            if("T".equals(chEvaluation.getIsTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", memoText, chEvaluation.getBusinessUnit(), tempMtsn);
            } else {
                mtsn = tempMtsn;
            }
            chEvaluation.setEvaluationMtsn(mtsn);

            if(isNewRecord) {
                session.save(chEvaluation);
            } else {
                session.update(chEvaluation);
            }

            BeanUtils.copyProperties(chEvaluation, chEvaluationHist);
            session.save(chEvaluationHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void saveChCca(ChCca chCca, String causeDescription, String caDescription, String preventDescription) throws IllegalAccessException, InvocationTargetException {
        writeChCca(chCca, causeDescription, caDescription, preventDescription, true);
    }

    public void updateChCca(ChCca chCca, String causeDescription, String caDescription, String preventDescription) throws IllegalAccessException, InvocationTargetException {
        writeChCca(chCca, causeDescription, caDescription, preventDescription, false);
    }

    private void writeChCca(ChCca chCca, String causeDescription, String caDescription, String preventDescription, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        ChCcaAudit chCcaHist = new ChCcaAudit();

        try {
            long tempMtsn;
            long mtsn;

            tempMtsn = (chCca.getCauseMtsn()== null) ? 0 : chCca.getCauseMtsn();
            if("T".equals(chCca.getIsCauseTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", causeDescription, chCca.getBusinessUnit(), tempMtsn);
            } else {
                mtsn = tempMtsn;
            }
            chCca.setCauseMtsn(mtsn);
            
            tempMtsn = (chCca.getCorrectMtsn()== null) ? 0 : chCca.getCorrectMtsn();
            if("T".equals(chCca.getIsCaTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", caDescription, chCca.getBusinessUnit(), tempMtsn);
            } else {
                mtsn = tempMtsn;
            }
            chCca.setCorrectMtsn(mtsn);
            tempMtsn = (chCca.getPreventMtsn()== null) ? 0 : chCca.getPreventMtsn();
            if("T".equals(chCca.getIsCaTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", preventDescription, chCca.getBusinessUnit(), tempMtsn);
            } else {
                mtsn = tempMtsn;
            }
            chCca.setPreventMtsn(tempMtsn);
            
            if(isNewRecord) {
                session.save(chCca);
            } else {
                session.update(chCca);
            }

            BeanUtils.copyProperties(chCca, chCcaHist);
            session.save(chCcaHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
}
