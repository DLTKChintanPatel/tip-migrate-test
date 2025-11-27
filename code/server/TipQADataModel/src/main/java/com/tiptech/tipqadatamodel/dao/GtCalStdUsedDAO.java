// LINT_TAG 14A120DD99825A2C3671B948EAA87F19F1F03E021DA07CF164615A199AF758FB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCalStdUsed;
import com.tiptech.tipqadatamodel.domain.GtCalStdUsedHist;
import com.tiptech.tipqadatamodel.dto.GtCalStdUsedReport;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedHistoryObj;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedObj;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedResponseList;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import static java.util.Objects.isNull;

import java.util.ArrayList;
import java.util.List;

import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository("GtCalStdUsedDAO")
@Transactional
public class GtCalStdUsedDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GtCalStdUsedDAO.class);
    
    public StandardToolUsedResponseList getGtStdToolUsed(String businessUnit, long gtsn){
        StringBuilder sql = new StringBuilder(256);
        sql.append("   SELECT \n" +
                " CAL.GTSN, CAL.TOOL_NUM, CAL.BUSINESS_UNIT, CAL.DATE_USED, \n" +
                " CAL.AUTO_LOAD, CAL.APPLIES_TO_INSPECTION, CAL.WHO_MODIFIED, CAL.DATE_MODIFIED, \n" +
                " CAL.GT_CAL_STD_USED_PK,  \n" +
                    "         (SELECT MAST.TOOL_NUM_DESC\n" +
                    "            FROM GT_MASTER MAST\n" +
                    "           WHERE     MAST.TOOL_NUM = CAL.TOOL_NUM\n" +
                    "                 AND MAST.BUSINESS_UNIT = CAL.BUSINESS_UNIT)\n" +
                    "             AS TOOL_NUM_DESC\n" +
                    "    FROM GT_CAL_STD_USED CAL\n" +
                    "   WHERE (CAL.GTSN = :gtsn) AND (CAL.BUSINESS_UNIT = :businessUnit)\n" +
                    " ORDER BY CAL.TOOL_NUM");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("gtsn", gtsn);

        StandardToolUsedResponseList response = new StandardToolUsedResponseList();
        List<StandardToolUsedObj> standardToolUsedList = new ArrayList<>();
        List<Object[]> queryResponse = query.list();
        for(Object[] element : queryResponse){
            StandardToolUsedObj record = new StandardToolUsedObj(element);
            standardToolUsedList.add(record);
        }
        response.setStandardToolUsedList(standardToolUsedList);
        return response;
    }
    
    public StandardToolUsedHistoryResponseDTO getGtStdToolUsedHist(String businessUnit, long gtsn){
        StringBuilder sql = new StringBuilder(256);
        sql.append("   SELECT \n" +
                " CAL.GTSN, CAL.TOOL_NUM, CAL.BUSINESS_UNIT, CAL.DATE_USED, \n" +
                " CAL.AUTO_LOAD, CAL.APPLIES_TO_INSPECTION, CAL.WHO_MODIFIED, CAL.DATE_MODIFIED, \n" +
                " CAL.GT_CAL_STD_USED_PK,  CAL.GT_CAL_STD_USED_HIST_PK, \n" +
                    "         (SELECT MAST.TOOL_NUM_DESC\n" +
                    "            FROM GT_MASTER MAST\n" +
                    "           WHERE     MAST.TOOL_NUM = CAL.TOOL_NUM\n" +
                    "                 AND MAST.BUSINESS_UNIT = CAL.BUSINESS_UNIT)\n" +
                    "             AS TOOL_NUM_DESC\n" +
                    "    FROM GT_CAL_STD_USED_HIST CAL\n" +
                    "   WHERE (CAL.GTSN = :gtsn) AND (CAL.BUSINESS_UNIT = :businessUnit)\n" +
                    " ORDER BY CAL.TOOL_NUM");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("gtsn", gtsn);

        StandardToolUsedHistoryResponseDTO response = new StandardToolUsedHistoryResponseDTO();
        List<StandardToolUsedHistoryObj> standardToolUsedHistList = new ArrayList<>();
        List<Object[]> queryResponse = query.list();
        for(Object[] element : queryResponse){
            StandardToolUsedHistoryObj record = new StandardToolUsedHistoryObj(element);
            standardToolUsedHistList.add(record);
        }
        response.setStandardToolUsedHistoryList(standardToolUsedHistList);
        return response;
    }
    
    public List<GtCalStdUsed> getCalStdUsedList(long gtsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "gtsn", gtsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        return queryList(GtCalStdUsed.class, conditions);
    }
    
    public void updateGtCalStdUsedRecord(GtCalStdUsed gtCalStdUsed, boolean isNew) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(2000);
            GtCalStdUsedHist gtCalStdUsedHist = new GtCalStdUsedHist();
            if(isNew){
                session.save(gtCalStdUsed);
            }
            else{
                session.update(gtCalStdUsed);
            }
            
            BeanUtils.copyProperties(gtCalStdUsed, gtCalStdUsedHist,getNullPropertyNames(gtCalStdUsed));
            session.save(gtCalStdUsedHist);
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
    
    public void deleteGtCalStdUsed(Session session, String businessUnit, long gtsn) throws Exception {
        StringBuilder sb = new StringBuilder(256);
        sb.append("DELETE FROM GT_CAL_STD_USED WHERE BUSINESS_UNIT = :businessUnit AND GTSN = :gtsn  ");
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("gtsn", gtsn);
        query.executeUpdate();
    }
    
     public void deleteGtCalStdUsedHist(Session session, String businessUnit, long gtsn) throws Exception {
        StringBuilder sb = new StringBuilder(256);
        sb.append("DELETE FROM GT_CAL_STD_USED_HIST WHERE BUSINESS_UNIT = :businessUnit AND GTSN = :gtsn  ");
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("gtsn", gtsn);
        query.executeUpdate();
    }
    
    public void deleteGtCalStdUsedRecord(GtCalStdUsed gtCalStdUsed) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(2000);
            session.delete(gtCalStdUsed);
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

    public List<GtCalStdUsedReport> getGtStdToolUsedForReport(String businessUnit, Long gtsn){
        List<GtCalStdUsedReport> standardToolUsedList = new ArrayList<>();
        if (isNull(gtsn)) {
            return standardToolUsedList;
        }
        StringBuilder sql = new StringBuilder(256);
        sql.append("  SELECT CAL.GTSN, CAL.TOOL_NUM, BU.BUSINESS_UNIT_DESC, CAL.DATE_USED, MAST.LAST_CAL_DATE, MAST.CAL_DUE_DATE, CAL.WHO_MODIFIED, CAL.DATE_MODIFIED \n" +
                "     FROM GT_CAL_STD_USED CAL LEFT JOIN GT_MASTER MAST ON(MAST.TOOL_NUM = CAL.TOOL_NUM \n" +
                "     AND MAST.BUSINESS_UNIT = CAL.BUSINESS_UNIT) \n" +
                "     LEFT JOIN G_BUSINESS_UNIT BU ON (BU.BUSINESS_UNIT = CAL.BUSINESS_UNIT AND BU.R_STATUS = 'A') \n" +
                "     WHERE (CAL.GTSN = :gtsn) AND (CAL.BUSINESS_UNIT = :businessUnit) ORDER BY CAL.TOOL_NUM");


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("gtsn", gtsn);

        List<Object[]> queryResponse = query.list();
        for(Object[] element : queryResponse){
            GtCalStdUsedReport record = new GtCalStdUsedReport(element);
            standardToolUsedList.add(record);
        }

        return standardToolUsedList;
    }
}
