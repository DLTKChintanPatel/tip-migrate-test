// LINT_TAG 8A60140243C580649B22C9603F5262245FEFB79B1C3FF57364D33A0536D06491
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.domain.SpcCriteriaHist;
import com.tiptech.tipqadatamodel.domain.SpcNumResult;
import com.tiptech.tipqadatamodel.domain.SpcResult;
import com.tiptech.tipqadatamodel.domain.SpcResultId;
import com.tiptech.tipqadatamodel.domain.SpcSession;
import com.tiptech.tipqadatamodel.domain.SpcWecoResult;
import com.tiptech.tipqadatamodel.dto.SpcSubgroupDTO;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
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
public class SpcDAO extends BaseDAO {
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
    
    public List<SpcSession> listSessions(List<String> businessUnits, Long sessionSn, String partNumber, String partRevision, String operationCode, Integer count) {
         Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcSession> criteria = builder.createQuery(SpcSession.class);
        Root<SpcSession> root = criteria.from(SpcSession.class);
        final List<Predicate> predicates = new ArrayList<>(53);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        if(!isNull(sessionSn)) {
            predicates.add(builder.equal(root.get("sessionSn"), sessionSn));
        }
        if(!isNullorEmpty(operationCode)) {
            if(operationCode.contains("%") || operationCode.contains("_")) {
                predicates.add(builder.like(root.get("operationCode"), operationCode));
            } else {
                predicates.add(builder.equal(root.get("operationCode"), operationCode));
            }
        }
        if(!isNullorEmpty(partNumber)) {
            if(partNumber.contains("%") || partNumber.contains("_")) {
                predicates.add(builder.like(root.get("partNumber"), partNumber));
            } else {
                predicates.add(builder.equal(root.get("partNumber"), partNumber));
            }
        }
        if(!isNullorEmpty(partRevision)) {
            if(partRevision.contains("%") || partRevision.contains("_")) {
                predicates.add(builder.like(root.get("partRevision"), partRevision));
            } else {
                predicates.add(builder.equal(root.get("partRevision"), partRevision));
            }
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
    
    public List<SpcCriteria> listCriteria(List<String> businessUnits, Long critSn, String partNumber, String partRevision, String operationCode, String critCode, Integer count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcCriteria> criteria = builder.createQuery(SpcCriteria.class);
        Root<SpcCriteria> root = criteria.from(SpcCriteria.class);
        final List<Predicate> predicates = new ArrayList<>(6);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        if(!isNull(critSn)) {
            predicates.add(builder.equal(root.get("critSn"), critSn));
        }
        if (!isNullorEmpty(partNumber)) {
            if (partNumber.contains("%") || partNumber.contains("_")) {
                predicates.add(builder.like(root.get("partNumber"), partNumber));
            } else {
                predicates.add(builder.equal(root.get("partNumber"), partNumber));
            }
        }
        if (!isNullorEmpty(partRevision)) {
            if (partRevision.contains("%") || partRevision.contains("_")) {
                predicates.add(builder.like(root.get("partRevision"), partRevision));
            } else {
                predicates.add(builder.equal(root.get("partRevision"), partRevision));
            }
        }
        if (!isNullorEmpty(operationCode)) {
            if (operationCode.contains("%") || operationCode.contains("_")) {
                predicates.add(builder.like(root.get("operationCode"), partRevision));
            } else {
                predicates.add(builder.equal(root.get("operationCode"), partRevision));
            }
        }
        if (!isNullorEmpty(critCode)) {
            if (critCode.contains("%") || critCode.contains("_")) {
                predicates.add(builder.like(root.get("critCode"), critCode));
            } else {
                predicates.add(builder.equal(root.get("critCode"), critCode));
            }
        }
        if(isNull(count)) {
            criteria.orderBy(builder.asc(root.get("displayOrder")), builder.asc(root.get("critDev")));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            return session.createQuery(criteria).getResultList();
        } else {
            criteria.orderBy(builder.desc(root.get("displayOrder")), builder.desc(root.get("critDev")));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            Query query = session.createQuery(criteria);
            query.setMaxResults(count);
            List<SpcCriteria> results = query.getResultList();
            Collections.reverse(results);
            return results;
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
    
    public List<SpcWecoResult> listWecoResults(String businessUnit, Long sessionSn, Long critSn, Integer count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcWecoResult> criteria = builder.createQuery(SpcWecoResult.class);
        Root<SpcWecoResult> root = criteria.from(SpcWecoResult.class);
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
            List<SpcWecoResult> results = query.getResultList();
            Collections.reverse(results);
            return results;
        } else {
            return query.getResultList();
        }
    }
    
    public List<SpcSubgroupDTO> listSubgroups(List<String> businessUnits, Long critSn) {
        Session session = sessionFactory.getCurrentSession();
        StringBuffer sb = new StringBuffer(2048);
        sb.append("SELECT\n");
        sb.append("       SESSION_SN,\n"); 
        sb.append("       CRIT_SN,\n"); 
        sb.append("       WORK_ORDER,\n"); 
        sb.append("       OPERATION_CODE,\n"); 
        sb.append("       PART_NUMBER,\n");
        sb.append("       PART_REVISION,\n"); 
        sb.append("       EMPLOYEE,\n"); 
        sb.append("       MACHINE,\n"); 
        sb.append("       CRIT_REV,\n"); 
        sb.append("       CRIT_TYPE,\n"); 
        sb.append("       XBAR,\n"); 
        sb.append("       RANGE,\n"); 
        sb.append("       RUCL,\n"); 
        sb.append("       RLCL,\n"); 
        sb.append("       CL_METHOD,\n"); 
        sb.append("       XCLUDE,\n"); 
        sb.append("       RESULT_MTSN,\n"); 
        sb.append("       REVISION_DATE,\n"); 
        sb.append("       MIN_MEASURE,\n"); 
        sb.append("       MAX_MEASURE,\n"); 
        sb.append("       XUCL,\n"); 
        sb.append("       XLCL,\n"); 
        sb.append("       RESULT_ID,\n"); 
        sb.append("       BUSINESS_UNIT,\n"); 
        sb.append("       CP_CL_CALC,\n"); 
        sb.append("       CPK_CL_CALC,\n"); 
        sb.append("       XBAR_BAR,\n"); 
        sb.append("       R_BAR,\n");
        sb.append("       XBAR_1_OUTSIDE_ZONE_A,\n"); 
        sb.append("       XBAR_2_OF_3_SUCC_IN_ZONE_A,\n"); 
        sb.append("       XBAR_4_OF_5_SUCC_IN_ZONE_B,\n"); 
        sb.append("       XBAR_8_SUCC_IN_ZONE_C,\n"); 
        sb.append("       XBAR_6_CONS_TREND,\n"); 
        sb.append("       XBAR_14_CONS_ALT,\n"); 
        sb.append("       XBAR_8_CONS_NOT_IN_ZONE_C,\n"); 
        sb.append("       XBAR_15_CONS_IN_ZONE_C,\n"); 
        sb.append("       RANGE_1_OUTSIDE_ZONE_A,\n"); 
        sb.append("       RANGE_2_OF_3_SUCC_IN_ZONE_A,\n"); 
        sb.append("       RANGE_4_OF_5_SUCC_IN_ZONE_B,\n"); 
        sb.append("       RANGE_8_SUCC_IN_ZONE_C,\n"); 
        sb.append("       RANGE_6_CONS_TREND,\n"); 
        sb.append("       RANGE_14_CONS_ALT,\n"); 
        sb.append("       RANGE_8_CONS_NOT_IN_ZONE_C,\n"); 
        sb.append("       RANGE_15_CONS_IN_ZONE_C\n");
        sb.append("FROM SPC_RESULT R INNER JOIN SPC_WECO_RESULT WR ON\n");
        sb.append("         R.BUSINESS_UNIT = WR.BUSINESS_UNIT\n");
        sb.append("     AND R.SESSION_SN = WR.SESSION_SN\n");
        sb.append("     AND R.CRIT_SN = WR.CRIT_SN\n");
        sb.append("     AND R.RESULT_ID = WR.RESULT_ID\n");
        sb.append("WHERE     BUSINESS_UNIT IN (:businessUnits)\n");
        sb.append("      AND CRIT_SN = :critSn\n");
        sb.append("ORDER BY R.RESULT_ID\n");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("critSn", critSn);
        List<Object[]> results = query.list();
        List<SpcSubgroupDTO> response = new ArrayList<>();
        if(!isNull(results) && !results.isEmpty()) {
            for(Object[] result : results) {
                SpcSubgroupDTO dto = new SpcSubgroupDTO();
                dto.setSessionSn(Long.parseLong(((Number)result[0]).toString()));
                dto.setCritSn(Long.parseLong(((Number)result[1]).toString()));
                dto.setWorkOrder((String)result[2]);
                dto.setOperationCode((String)result[3]);
                dto.setPartNumber((String)result[4]);
                dto.setPartRevision((String)result[5]);
                dto.setEmployee((String)result[6]);
                dto.setMachine((String)result[7]);
                dto.setCritRev(!isNull(result[8]) ? Long.parseLong(((Number)result[8]).toString()) : null);
                dto.setCritType((String)result[9]);
                dto.setXbar(!isNull(result[10]) ? new BigDecimal(((Number)result[10]).toString()) : null);
                dto.setRange(!isNull(result[11]) ? new BigDecimal(((Number)result[11]).toString()) : null);
                dto.setRucl(!isNull(result[12]) ? new BigDecimal(((Number)result[12]).toString()) : null);
                dto.setRlcl(!isNull(result[13]) ? new BigDecimal(((Number)result[13]).toString()) : null);
                dto.setClMethod((String)result[14]);
                dto.setXclude((String)result[15]);
                dto.setResultMtsn(!isNull(result[16]) ? Long.parseLong(((Number)result[16]).toString()) : null);
                dto.setRevisionDate((Date)result[17]);
                dto.setMinMeasure(!isNull(result[18]) ? new BigDecimal(((Number)result[18]).toString()) : null);
                dto.setMaxMeasure(!isNull(result[19]) ? new BigDecimal(((Number)result[19]).toString()) : null);
                dto.setXucl(!isNull(result[20]) ? new BigDecimal(((Number)result[20]).toString()) : null);
                dto.setXlcl(!isNull(result[21]) ? new BigDecimal(((Number)result[21]).toString()) : null);
                dto.setResultId(!isNull(result[22]) ? Long.parseLong(((Number)result[22]).toString()) : null);
                dto.setBusinessUnit((String)result[23]);
                dto.setCpClCalc(!isNull(result[24]) ? new BigDecimal(((Number)result[24]).toString()) : null);
                dto.setCpkClCalc(!isNull(result[25]) ? new BigDecimal(((Number)result[25]).toString()) : null);
                dto.setXbarBar(!isNull(result[26]) ? new BigDecimal(((Number)result[26]).toString()) : null);
                dto.setRBar(!isNull(result[27]) ? new BigDecimal(((Number)result[27]).toString()) : null);
                dto.setXbar1OutsideZoneA((String)result[28]);
                dto.setXbar2Of3SuccInZoneA((String)result[29]);
                dto.setXbar4Of5SuccInZoneB((String)result[30]);
                dto.setXbar8SuccInZoneC((String)result[31]);
                dto.setXbar6ConsTrend((String)result[32]);
                dto.setXbar14ConsAlt((String)result[33]);
                dto.setXbar8ConsNotInZoneC((String)result[34]);
                dto.setXbar15ConsInZoneC((String)result[35]);
                dto.setRange1OutsideZoneA((String)result[36]);
                dto.setRange2Of3SuccInZoneA((String)result[37]);
                dto.setRange4Of5SuccInZoneB((String)result[38]);
                dto.setRange8SuccInZoneC((String)result[39]);
                dto.setRange6ConsTrend((String)result[40]);
                dto.setRange14ConsAlt((String)result[41]);
                dto.setRange8ConsNotInZoneC((String)result[42]);
                dto.setRange15ConsInZoneC((String)result[43]);
                response.add(dto);
            }
            return response;
        } else {
            return new ArrayList<>();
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
    
    public void updateSaveCriteria(SpcCriteria criteria, boolean isNew) {
        if(criteria.getSpcCriteriaPk() == 0 && isNew) {
            criteria.setCritSn(getNext("SPC_CRITERIA", criteria.getBusinessUnit(), "CRIT_SN").getNextId());
        }
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            SpcCriteriaHist hist = new SpcCriteriaHist();
            copyProperties(criteria, hist);
            session.saveOrUpdate(criteria);
            session.save(hist);
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public void updateSaveSession(SpcSession spcSession, boolean isNew) {
        if(spcSession.getSpcSessionPk() == 0 && isNew) {
            spcSession.setSessionSn(getNext("SPC_SESSION", spcSession.getBusinessUnit(), "SESSION_SN").getNextId());
        }
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.saveOrUpdate(session);
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public void updateSaveResult(SpcResult result) {
        Session session = sessionFactory.getCurrentSession();
        session.saveOrUpdate(result);
    }
    
    public void updateSaveWecoResult(SpcWecoResult wecoResult) {
        Session session = sessionFactory.getCurrentSession();
        session.saveOrUpdate(wecoResult);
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
