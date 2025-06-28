// LINT_TAG 54CF036497CFA740268F369F1F327D17BAB037F8709308AFEE202447DC9F66C0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtStdUsed;
import com.tiptech.tipqadatamodel.domain.GtStdUsedHist;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
 @Repository("GtStdUsedDAO")
@Transactional
public class GtStdUsedDAO extends BaseDAO{
     @Autowired
    private SessionFactory sessionFactory;
    
     public List<GtStdUsed> getGtStdUsed(List<String> businessUnits, String toolNum) {
         List<QueryCondition> conditions = new ArrayList<>();
         if (!StringHelper.isNullorEmpty(toolNum)) {
            if (toolNum.contains("%") || toolNum.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", toolNum));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
            }
         }
         conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
         List<OrderCondition> orderConditions = new ArrayList<>();
         orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "gtStdUsedPk"));
         return queryList(GtStdUsed.class, conditions, orderConditions);
     }
     
      public GtStdUsed getGtStdUsed(String businessUnit, String toolNum, String stdToolNum) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "stdToolNum", stdToolNum));

        return querySingle(GtStdUsed.class, conditions);
    }

    public GtStdUsed getGtStdUsed(Long PK) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "gtStdUsedPk", PK));

        return querySingle(GtStdUsed.class, conditions);
    }
      
       public void saveOrUpdate(GtStdUsed gtStdUsed, boolean isNewRecord) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtStdUsed);
            } else {
                 session.update(gtStdUsed);
            }
           String[] excluded = {"gtStdUsedHistPk"};
           GtStdUsedHist gtStdUsedHist = new  GtStdUsedHist() ;         
           PropertyHelper.copyProperties(gtStdUsed, gtStdUsedHist);
            session.save(gtStdUsedHist);
            
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }
       
    public Boolean deleteGtStdUsed(String businessUnit, String toolNum, String stdToolNum) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM GT_STD_USED WHERE BUSINESS_UNIT = :businessUnit AND TOOL_NUM = :toolNum AND STD_TOOL_NUM = :stdToolNum");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("toolNum", toolNum);
        query.setParameter("stdToolNum", stdToolNum);
        query.executeUpdate();
        return true;
    }   
    
}
