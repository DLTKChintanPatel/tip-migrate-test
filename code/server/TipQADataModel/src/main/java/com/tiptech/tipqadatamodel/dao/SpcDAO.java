// LINT_TAG E9D3029DF956C729C7068116290A88FCD5DE67D32A235C29A0EA0724FAFF6EC7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.domain.SpcNumResult;
import com.tiptech.tipqadatamodel.domain.SpcResult;
import com.tiptech.tipqadatamodel.domain.SpcResultId;
import com.tiptech.tipqadatamodel.domain.SpcSession;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "SpcDAO")
@Transactional
public class SpcDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UtilDAO utilDAO;
    
    public long countNumResults(String businessUnit, long sessionSn, long critSn) {
        Session session = sessionFactory.getCurrentSession();
        StringBuffer sb = new StringBuffer(2048);
        sb.append("SELECT COUNT(*)\n");
        sb.append("FROM SPC_NUM_RESULT\n");
        sb.append("WHERE BUSINESS_UNIT = :businessUnit\n");
        sb.append("AND SESSION_SN = :sessionSn\n");
        sb.append("AND CRIT_SN = :critSn\n");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("sessionSn", sessionSn);
        query.setParameter("critSn", critSn);
        Object result = query.uniqueResult();
        if(!isNull(result)) {
            return Long.parseLong(((Number)result).toString());
        } else {
            return 0;
        }
    }
    
    public SpcSession getSession(String businessUnit, long sessionSn) {
         Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcSession> criteria = builder.createQuery(SpcSession.class);
        Root<SpcSession> root = criteria.from(SpcSession.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("sessionSn"), sessionSn));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcSession> sessions = session.createQuery(criteria).getResultList();
        if(!isNull(sessions) && !sessions.isEmpty()) {
            return sessions.get(0);
        } else {
            return null;
        }
    }
    
    public List<SpcSession> listSessions(String businessUnit, SpcCriteria spcCriteria, Integer count) {
         Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcSession> criteria = builder.createQuery(SpcSession.class);
        Root<SpcSession> root = criteria.from(SpcSession.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if(!isNullorEmpty(spcCriteria.getOperationCode())) {
            predicates.add(builder.equal(root.get("operationCode"), spcCriteria.getOperationCode()));
        }
        if(!isNullorEmpty(spcCriteria.getPartNumber())) {
            predicates.add(builder.equal(root.get("partNumber"), spcCriteria.getPartNumber()));
        }
        if(!isNullorEmpty(spcCriteria.getPartRevision())) {
            predicates.add(builder.equal(root.get("partRevision"), spcCriteria.getPartRevision()));
        }
        if(!isNull(count)) {
            criteria.orderBy(builder.desc(root.get("sessionSn")));
        } else {
            criteria.orderBy(builder.asc(root.get("sessionSn")));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        Query query = session.createQuery(criteria);
        if(!isNull(count)) {
            query.setMaxResults(count);
            List<SpcSession> results = query.getResultList();
            Collections.reverse(results);
            return results;
        } else {
            return query.getResultList();
        }
    }
    
    public List<SpcNumResult> listNumResults(String businessUnit, Long sessionSn, Long critSn, Integer count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcNumResult> criteria = builder.createQuery(SpcNumResult.class);
        Root<SpcNumResult> root = criteria.from(SpcNumResult.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if(!isNull(sessionSn)) {
            predicates.add(builder.equal(root.get("sessionSn"), sessionSn));
        }
        if(!isNull(critSn)) {
            predicates.add(builder.equal(root.get("critSn"), critSn));
        }
        if(!isNull(count)) {
            criteria.orderBy(builder.desc(root.get("resultCounter")));
        } else {
            criteria.orderBy(builder.asc(root.get("resultCounter")));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        Query query = session.createQuery(criteria);
        if(!isNull(count)) {
            query.setMaxResults(count);
            List<SpcNumResult> results = query.getResultList();
            Collections.reverse(results);
            return results;
        } else {
            return query.getResultList();
        }
    }
    
    public List<SpcResult> listResults(String businessUnit, Long sessionSn, Long critSn, Integer count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcResult> criteria = builder.createQuery(SpcResult.class);
        Root<SpcResult> root = criteria.from(SpcResult.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if(!isNull(sessionSn)) {
            predicates.add(builder.equal(root.get("sessionSn"), sessionSn));
        }
        if(!isNull(critSn)) {
            predicates.add(builder.equal(root.get("critSn"), critSn));
        }
        if(!isNull(count)) {
            criteria.orderBy(builder.desc(root.get("resultId")));
        } else {
            criteria.orderBy(builder.asc(root.get("resultId")));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        Query query = session.createQuery(criteria);
        if(!isNull(count)) {
            query.setMaxResults(count);
            List<SpcResult> results = query.getResultList();
            Collections.reverse(results);
            return results;
        } else {
            return query.getResultList();
        }
    }
    
    public int countResultsNumResults(String businessUnit, long critSn, Integer count) {
        List<SpcResult> results = listResults(businessUnit, null, critSn, count);
        int numResultCount = 0;
        for(SpcResult result : results) {
            numResultCount += countNumResults(businessUnit, result.getSessionSn(), result.getCritSn());
        }
        return numResultCount;
    }
    
    public SpcCriteria getCriteria(String businessUnit, long critSn) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcCriteria> criteria = builder.createQuery(SpcCriteria.class);
        Root<SpcCriteria> root = criteria.from(SpcCriteria.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("critSn"), critSn));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcCriteria> spcCriteria = session.createQuery(criteria).getResultList();
        if(!spcCriteria.isEmpty()) {
            return spcCriteria.get(0);
        } else {
            return null;
        }
    }
    
    public void registerNumResult(String businessUnit, long sessionSn, long critSn, BigDecimal measure) {
        List<SpcNumResult> numResults = listNumResults(businessUnit, sessionSn, critSn, 1);
        long resultCounter = 1;
        if(!numResults.isEmpty()) {
            resultCounter = numResults.get(0).getResultCounter() + 1;
        }
        SpcNumResult numResult = new SpcNumResult();
        numResult.setSessionSn(sessionSn);
        numResult.setCritSn(critSn);
        numResult.setMeasure(measure);
        numResult.setDateModified(utilDAO.getDBCurrentDate());
        numResult.setResultCounter(resultCounter);
        numResult.setBusinessUnit(businessUnit);
        Session session = sessionFactory.getCurrentSession();
        session.save(numResult);
    }
    
    public void saveOrUpdateResult(SpcResult result) {
        Session session = sessionFactory.getCurrentSession();
        session.saveOrUpdate(result);
    }
    
    public long getNextResultId(String businessUnit, long critSn, String operationCode, String partNumber, String machine) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
        
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<SpcResultId> criteria = builder.createQuery(SpcResultId.class);
            Root<SpcResultId> root = criteria.from(SpcResultId.class);
            final List<Predicate> predicates = new ArrayList<>(3);
            predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
            predicates.add(builder.equal(root.get("critSn"), critSn));
//            predicates.add(builder.equal(root.get("operationCode"), operationCode));
//            predicates.add(builder.equal(root.get("partNumber"), partNumber));
//            predicates.add(builder.equal(root.get("machine"), machine));
            criteria.orderBy(builder.asc(root.get("spcResultIdPk")));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            List<SpcResultId> entries = session.createQuery(criteria).getResultList();
            long nextId = 1;
            if (!entries.isEmpty()) {
                SpcResultId entry = entries.get(0);
                nextId = entry.getNextId();
                entry.setNextId(nextId + 1);
                session.update(entry);
            } else {
                SpcResultId newEntry = new SpcResultId();
                newEntry.setCritSn(critSn);
                newEntry.setOperationCode(operationCode);
                newEntry.setPartNumber(partNumber);
                newEntry.setMachine(machine);
                newEntry.setNextId(2);
                newEntry.setBusinessUnit(businessUnit);
                session.save(newEntry);
            }
            transaction.commit();
            return nextId;
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }

            session.close();
            throw e;
        }
    }
}
