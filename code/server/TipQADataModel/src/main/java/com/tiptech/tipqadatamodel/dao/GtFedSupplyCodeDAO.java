// LINT_TAG EBAE930913FF345F1EE2AAAD3541D400CC779D898DA7C7A491D80089461E8AA0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtFedSupplyCode;
import com.tiptech.tipqadatamodel.domain.GtFedSupplyCodeExt;
import com.tiptech.tipqadatamodel.dto.GtFedSupplyCodeRequestDTO;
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
@Repository(value = "GtFedSupplyCodeDAO")
@Transactional
public class GtFedSupplyCodeDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtFedSupplyCode> getFederalSupplyCode(List<String> businessUnits, GtFedSupplyCodeRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if (!StringHelper.isNullorEmpty(req.getFedSupplyCode())) {
            if (req.getFedSupplyCode().contains("%") || req.getFedSupplyCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "fedSupplyCode", req.getFedSupplyCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "fedSupplyCode", req.getFedSupplyCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getFedSupplyCodeDesc())) {
            if (req.getFedSupplyCodeDesc().contains("%") || req.getFedSupplyCodeDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "fedSupplyCodeDesc", req.getFedSupplyCodeDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "fedSupplyCodeDesc", req.getFedSupplyCodeDesc()));
            }
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        
        if (!StringHelper.isNullorEmpty(req.getStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getStatus()));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "fedSupplyCode"));
        List<GtFedSupplyCode> list = queryList(GtFedSupplyCode.class, conditions, orders, session);
        return list;
    }

    public GtFedSupplyCode getFederalSupplyCode(String fedSupplyCode,String rstatus, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fedSupplyCode", fedSupplyCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        GtFedSupplyCode response = querySingle(GtFedSupplyCode.class, conditions);
        return response;
    }
    
    public GtFedSupplyCodeExt getFederalSupplyCodeExt(String fedSupplyCode, String businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "fedSupplyCode", fedSupplyCode, "gtFedSupplyCodeExtId"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits, "gtFedSupplyCodeExtId"));
        GtFedSupplyCodeExt response = querySingle(GtFedSupplyCodeExt.class, conditions);
        return response;
    }

    public void saveOrUpdateFederalSupplyCode(GtFedSupplyCode gtFedSupplyCode, Boolean isIsNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isIsNew) {
                session.save(gtFedSupplyCode);
            } else {
                session.update(gtFedSupplyCode);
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

    public void deleteFederalSupplyCode(GtFedSupplyCode fedsupplycode) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(fedsupplycode);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

}
