// LINT_TAG 9029283D6FDCC2291C28A0A847D21DF760F00E96680DA7DEB0919C80E4D18385
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtToolCriticality;
import com.tiptech.tipqadatamodel.dto.GtToolCriticalityRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.ArrayList;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtToolCriticalityDAO")
@Transactional

public class GtToolCriticalityDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GtToolCriticality> getAssetCriticalityCode(List<String> businessUnits, GtToolCriticalityRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
       // Criteria cr = session.createCriteria(GtToolCriticality.class);
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(req.getToolCriticalityCode())) {
            if (req.getToolCriticalityCode().contains("%") || req.getToolCriticalityCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"toolCriticalityCode", req.getToolCriticalityCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"toolCriticalityCode", req.getToolCriticalityCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolCriticalityDesc())) {
            if (req.getToolCriticalityDesc().contains("%") || req.getToolCriticalityDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"toolCriticalityDesc", req.getToolCriticalityDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"toolCriticalityDesc", req.getToolCriticalityDesc()));
            }
        }
        
        if (req.getPriority()!=0) {
            conditions.add(new QueryCondition(ConditionType.LIKE,"priority", req.getPriority()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", req.getStatus()));
        }
           if("T".equals(req.getIsDefault())) {
               conditions.add(new QueryCondition(ConditionType.EQ,"isDefault", "T"));
            } else if("F".equals(req.getIsDefault())) {
               conditions.add(new QueryCondition(ConditionType.EQ,"isDefault", "F"));
        }
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        // RStaus & priority
        //  cr.add(Restrictions.eq("RStatus", req.getRStatus()));       

        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "toolCriticalityCode"));
       
        
        List<GtToolCriticality> list =  queryList(GtToolCriticality.class, conditions, orderConditions);
        return list;

    }

    public GtToolCriticality getAssetCriticalityCode(String toolCriticalityCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"toolCriticalityCode", toolCriticalityCode));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        
        GtToolCriticality response =  querySingle(GtToolCriticality.class, conditions);
        return response;
    }
    
    public List<GtToolCriticality> duplicateAssetCriticalityCode(String toolCriticalityCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"toolCriticalityCode", toolCriticalityCode));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        List<GtToolCriticality> response =  queryList(GtToolCriticality.class, conditions);
        return response;
    }

    public void saveOrUpdateAssetCriticalityCode(GtToolCriticality gtToolCriticality, Boolean isIsNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isIsNew) {
                session.save(gtToolCriticality);
            } else {
                session.update(gtToolCriticality);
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
    }

    public void deleteAssetCriticalityCode(GtToolCriticality toolCriticality) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(toolCriticality);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
}
