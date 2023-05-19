// LINT_TAG AC0AEF30D3F6872CCC2958B2B80F47C31D43899033E3AB8018ADB39A1B0913C6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtResultToolUsage;
import com.tiptech.tipqadatamodel.domain.GtResultToolUsageHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value="GtResultToolUsageDAO")
@Transactional
public class GtResultToolUsageDAO extends BaseDAO{
    
    
    public List<GtResultToolUsage> getGtResultToolUsageList(long gtsn, List<String> businessUnits) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GtResultToolUsage.class);
//        cr.add(Restrictions.eq("gtsn", gtsn));
//        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"gtsn", gtsn));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        List<GtResultToolUsage> resultList =  queryList(GtResultToolUsage.class, conditions);
        return resultList;
    }

    public GtResultToolUsage saveTool(GtResultToolUsage gtResultToolUsage) throws Exception {
        Session session = sessionFactory.openSession();
        GtResultToolUsage response = null;
        try {
            response = saveTool(session, gtResultToolUsage);
        } catch (Exception iae) {
            Exception exception = new Exception(iae);
            throw exception;
        } finally {
            session.close();
        }
        return response;
    }

    public GtResultToolUsage saveTool(Session session, GtResultToolUsage gtResultToolUsage) throws Exception {
        ZNextId nextId = null;
        GtResultToolUsageHist gtResultToolUsageHist = new GtResultToolUsageHist();
        BeanUtils.copyProperties(gtResultToolUsage, gtResultToolUsageHist);
        
        if (gtResultToolUsage.getUsageSn()== 0) {
            nextId = getNext("GT_RESULT_TOOL_USAGE", gtResultToolUsage.getBusinessUnit(), "USAGE_SN");
            gtResultToolUsage.setUsageSn(nextId.getNextId());
        }
        nextId = getNext("GT_RESULT_TOOL_USAGE_HIST", gtResultToolUsage.getBusinessUnit(), "USAGE_SN");
        gtResultToolUsageHist.setUsageSn(nextId.getNextId());

        Transaction tx = session.beginTransaction();
        try {
            tx.setTimeout(1000);          
            session.saveOrUpdate(gtResultToolUsage);            
            session.save(gtResultToolUsageHist);
            
            tx.commit();
            
            gtResultToolUsage = getGtResultToolUsage(gtResultToolUsage.getUsageSn(), gtResultToolUsage.getBusinessUnit());  //return back record with PK.
            
        } catch (Exception iae) {
            tx.rollback();
            Exception exception = new Exception(iae);
            throw exception;
        }
        return gtResultToolUsage;
    }

    public void deleteTool(GtResultToolUsage gtResultToolUsage, GtResultToolUsageHist gtResultToolUsageHist) throws Exception {
        if (gtResultToolUsage != null) {
            ZNextId nextId = getNext("GT_RESULT_TOOL_USAGE_HIST", gtResultToolUsage.getBusinessUnit(), "USAGE_SN");
            gtResultToolUsageHist.setUsageSn(nextId.getNextId());
            Session session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            try {
                tx.setTimeout(1000);
                session.delete(gtResultToolUsage);
                session.save(gtResultToolUsageHist);
                tx.commit();
                session.close();
            } catch (IllegalArgumentException iae) {
                tx.rollback();
                session.close();
                Exception exception = new Exception(iae);
                throw exception;
            }
        }
    }

    public List<GtResultToolUsageHist> getGtAssteRecordedHistList(Long gtsn, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gtsn", gtsn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GtResultToolUsageHist.class, conditions);
    }
    
    public GtResultToolUsage getGtResultToolUsage(long usageSn, String BusinessUnit) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"usageSn", usageSn));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", BusinessUnit));
        return querySingle(GtResultToolUsage.class, conditions);
    }
}
