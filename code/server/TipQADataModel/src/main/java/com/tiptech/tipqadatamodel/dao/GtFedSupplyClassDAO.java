// LINT_TAG 7D81A8BED6E8AB7818D103695422D306D7DF819D1BC2B62347E99299F1802E1B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtFedSupplyClass;
import com.tiptech.tipqadatamodel.dto.GtFedSupplyClassRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtFedSupplyClassDAO")
@Transactional
public class GtFedSupplyClassDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtFedSupplyClass> getFederalSupplyClassification(List<String> businessUnits, GtFedSupplyClassRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(req.getFedSupplyClass())) {
            if (req.getFedSupplyClass().contains("%") || req.getFedSupplyClass().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "fedSupplyClass", req.getFedSupplyClass()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "fedSupplyClass", req.getFedSupplyClass()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getFedSupplyClassDesc())) {
            if (req.getFedSupplyClassDesc().contains("%") || req.getFedSupplyClassDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "fedSupplyClassDesc", req.getFedSupplyClassDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "fedSupplyClassDesc", req.getFedSupplyClassDesc()));
            }
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        
        if (!StringHelper.isNullorEmpty(req.getRstatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getRstatus()));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "fedSupplyClass"));
        List<GtFedSupplyClass> list = queryList(GtFedSupplyClass.class, conditions, orders, session);
        return list;

    }

    public GtFedSupplyClass getFederalSupplyClassification(String fedSupplyClass, String rstatus, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fedSupplyClass", fedSupplyClass));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        GtFedSupplyClass response = querySingle(GtFedSupplyClass.class, conditions);
        return response;
    }

    public void saveOrUpdateFederalSupplyClassification(GtFedSupplyClass gtFedSupplyClass, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtFedSupplyClass);
            } else {
                session.update(gtFedSupplyClass);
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

    public void deleteFederalSupplyClassification(GtFedSupplyClass fedSupplyClass) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(fedSupplyClass);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    
}
