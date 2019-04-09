// LINT_TAG 59FEFD9D6A5F9F19FA5E4A31C000FCED9BF428AE8A55E2B3A647B4B4581559B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCalStdUsed;
import com.tiptech.tipqadatamodel.domain.GtCalStdUsedHist;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedHistoryObj;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedObj;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedResponseList;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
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
        sql.append("   SELECT CAL.*,\n" +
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
        sql.append("   SELECT CAL.*,\n" +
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
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCalStdUsed.class);
        cr.add(Restrictions.eq("gtsn", gtsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<GtCalStdUsed> gtCalStdUsedList = cr.list();
        return gtCalStdUsedList;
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
}
