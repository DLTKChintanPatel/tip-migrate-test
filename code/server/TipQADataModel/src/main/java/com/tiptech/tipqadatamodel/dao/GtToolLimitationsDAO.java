// LINT_TAG A97C12F97B99B4AF474CEEF97BFBB100CF21C32AA7C9CDF4A58710F06EFE65D7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtToolLimitations;
import com.tiptech.tipqadatamodel.dto.AssetLimitationRequestDTO;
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

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtToolLimitationsDAO")
@Transactional
public class GtToolLimitationsDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GtToolLimitations> getAssetLimitation(List<String> businessUnits, AssetLimitationRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(req.getToolLimitationCode())) {
            if (req.getToolLimitationCode().contains("%") || req.getToolLimitationCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"toolLimitationCode", req.getToolLimitationCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"toolLimitationCode", req.getToolLimitationCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolLimitationDesc())) {
            if (req.getToolLimitationDesc().contains("%") || req.getToolLimitationDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"toolLimitationDesc", req.getToolLimitationDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"toolLimitationDesc", req.getToolLimitationDesc()));
            }
        }
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        
         if(!StringHelper.isNullorEmpty(req.getRstatus())) {
             conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", req.getRstatus()));
        }//cr.add(Restrictions.eq("RStatus", "A"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "toolLimitationCode"));
        List<GtToolLimitations> list =  queryList(GtToolLimitations.class, conditions, orderConditions);
        return list;

    }

    public GtToolLimitations getAssetLimitation(String toolLimitationCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"toolLimitationCode", toolLimitationCode));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        GtToolLimitations response = querySingle(GtToolLimitations.class, conditions);
        return response;
    }


    public void saveOrUpdateAssetLimitation(GtToolLimitations gtToolLimitations, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtToolLimitations);
            } else {
                session.update(gtToolLimitations);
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

    public void deleteAssetLimitation(GtToolLimitations toolLimitations) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(toolLimitations);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
}
