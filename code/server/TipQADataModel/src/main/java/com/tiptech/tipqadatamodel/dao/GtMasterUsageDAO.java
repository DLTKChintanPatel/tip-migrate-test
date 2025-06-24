/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.dto.GtMasterUsageRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
@Repository("GtMasterUsageDAO")
@Transactional
public class GtMasterUsageDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtMasterUsage> getGtMasterUsage(List<String> businessUnits, GtMasterUsageRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", req.getToolNum()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getModule())) {
            if (req.getModule().contains("%") || req.getModule().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "module", req.getModule()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "module", req.getModule()));
            }
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        if (req.getGtUsageSn() != 0) {
            conditions.add(new QueryCondition(ConditionType.IN, "gtUsageSn", req.getGtUsageSn()));
        }
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "gtMasterUsagePk"));

        List<GtMasterUsage> list = queryList(GtMasterUsage.class, conditions, orderConditions);

        return list;

    }

    public GtMasterUsage getGtMasterUsage(List<String> businessUnits, String toolNum) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", toolNum));

        GtMasterUsage gtMasterUsage = querySingle(GtMasterUsage.class, conditions);
        return gtMasterUsage;
    }

    public void saveOrUpdate(GtMasterUsage gtMasterUsage, boolean isNewRecord) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtMasterUsage);
            } else {
                session.update(gtMasterUsage);
            }
           
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }

    
}
