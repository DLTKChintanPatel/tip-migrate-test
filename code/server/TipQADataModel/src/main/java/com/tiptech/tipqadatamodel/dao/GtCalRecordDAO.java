// LINT_TAG 1C571777507C3A7D868BAD982C3EA7F86F1EC911972A837FBCD5D577628E9C63
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.apache.logging.log4j.Level;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository("GtCalRecordDAO")
@Transactional
public class GtCalRecordDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GtCalRecordDAO.class);
    
    public GtCalRecord getGtCalRecord(String businessUnit, long gtsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "gtsn", gtsn));
        GtCalRecord gtMaster = querySingle(GtCalRecord.class, conditions);
        logger.log(Level.DEBUG, "08. Finished checking GtCalRecord uniqueness :\n"+gtMaster);
        return gtMaster;
    }
    
    public GtCalRecord getGtCalRecordPmNotCompleted(String businessUnit, String toolNum ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "calType", "P"));
        conditions.add(new QueryCondition(ConditionType.NULL, "completeDate", null));
        logger.log(Level.DEBUG, "09. About to check GtCalRecord uniqueness");
        GtCalRecord gtMaster = querySingle(GtCalRecord.class, conditions);
        logger.log(Level.DEBUG, "10. Finished checking GtCalRecord uniqueness :\n"+gtMaster);
        return gtMaster;
    }
    
    public void updateGtCalRecord(GtCalRecord gtCalRecord) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(2000);
            session.update(gtCalRecord);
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

    public List<GtCalRecord> getGtCalRecordListPerNcsn(Session session, long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"ncsn", ncsn));
        List<GtCalRecord> gtMaster = queryList(GtCalRecord.class, conditions, session);
        return gtMaster;
    }
    
    public long saveUpdateGtCalRecord(GtCalRecord gtCalRecord) {
        Transaction tx = null;
        ZNextId gtSnNext = null;
        boolean newGtCal = gtCalRecord.getGtsn() == 0;
        if ( gtCalRecord.getGtsn()== 0 ) {
            gtSnNext = getNext( "GT_CAL_RECORD", gtCalRecord.getBusinessUnit(), "GTSN" );
            gtCalRecord.setGtsn( gtSnNext.getNextId() );
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(2000);
            if(newGtCal) {
                session.save(gtCalRecord);
            } else {
                session.update(gtCalRecord);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return gtCalRecord.getGtsn();
    }
      
    public void deleteGtCalRecord(Session session, String businessUnit, long gtsn) throws Exception {
        StringBuilder sb = new StringBuilder(256);
        sb.append("DELETE FROM GT_CAL_RECORD WHERE BUSINESS_UNIT = :businessUnit AND GTSN = :gtsn  ");
        NativeQuery query = session.createNativeQuery(sb.toString());
        
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("gtsn", gtsn);
        query.executeUpdate();
    }
    
    public List<GtCritRequiredTools> getGtCriteriaReqToolList(long critSn, long critRev, String critCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<GtCritRequiredTools> response = queryList(GtCritRequiredTools.class, conditions);
        return response;
    }
    
    // RECONCILIATION: Get latest calibration record for a tool number
    public GtCalRecord getLatestGtCalRecord(String businessUnit, String toolNum) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        
        // Get all calibration records for this tool and find the latest one
        List<GtCalRecord> calRecords = queryList(GtCalRecord.class, conditions);
        
        if (calRecords != null && !calRecords.isEmpty()) {
            // Find the record with the highest GTSN (latest)
            GtCalRecord latestRecord = null;
            long maxGtsn = 0L;
            for (GtCalRecord record : calRecords) {
                if (record.getGtsn() > maxGtsn) {
                    maxGtsn = record.getGtsn();
                    latestRecord = record;
                }
            }
            return latestRecord;
        }
        
        return null;
    }
}
