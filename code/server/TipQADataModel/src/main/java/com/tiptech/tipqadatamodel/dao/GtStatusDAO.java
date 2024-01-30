// LINT_TAG 3FB4E6337460CD7846527C20AF92A96674C9CB912531AD727C44D32E6B1606C8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.dto.AssetStatusRequestDTO;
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
@Repository(value = "GtStatusDAO")
@Transactional
public class GtStatusDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GtStatus> getAssetStatusQueryScreen(List<String> businessUnits, AssetStatusRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(req.getGtStatusCode())) {
            if (req.getGtStatusCode().contains("%") || req.getGtStatusCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"gtStatusCode",  req.getGtStatusCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"gtStatusCode", req.getGtStatusCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getStatusDesc())) {
            if (req.getStatusDesc().contains("%") || req.getStatusDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"statusDesc", req.getStatusDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"statusDesc", req.getStatusDesc()));
            }
        }
        if ("T".equals(req.getPreventModUsage())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"preventModUsage", "T"));
        } else if ("F".equals(req.getPreventModUsage())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"preventModUsage", "F"));
        }
        if ("T".equals(req.getPreventTransChkOut())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"preventTransChkOut", "T"));
        } else if ("F".equals(req.getPreventTransChkOut())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"preventTransChkOut", "F"));
        }
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        if ("T".equals(req.getRecalcCalDueChkOutEmp())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"recalcCalDueChkOutEmp", "T"));
        } else if ("F".equals(req.getRecalcCalDueChkOutEmp())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"recalcCalDueChkOutEmp", "F"));
        }
        if ("T".equals(req.getRecalcCalDueChkOutSup())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"recalcCalDueChkOutSup", "T"));
        } else if ("F".equals(req.getRecalcCalDueChkOutSup())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"recalcCalDueChkOutSup", "F"));
        }
        if ("T".equals(req.getRecalcCalDueTransOut())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"recalcCalDueTransOut", "T"));
        } else if ("F".equals(req.getRecalcCalDueTransOut())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"recalcCalDueTransOut", "F"));
        }
        if (!StringHelper.isNullorEmpty(req.getStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", req.getStatus()));
        }
        if ("T".equals(req.getPreventToolsFromReport())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"preventToolsFromReport", "T"));
        } else if ("F".equals(req.getPreventToolsFromReport())) {
            conditions.add(new QueryCondition(ConditionType.EQ,"preventToolsFromReport", "F"));
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "gtStatusCode"));
        List<GtStatus> list =  queryList(GtStatus.class, conditions, orderConditions);
        return list;

    }

    public GtStatus getAssetStatus(String gtStatusCode,String rstatus, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"gtStatusCode", gtStatusCode));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", rstatus));
        GtStatus response = querySingle(GtStatus.class, conditions);
        return response;
    }

    public void saveOrUpdateAssetStatus(GtStatus gtStatus, Boolean isIsNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isIsNew) {
                session.save(gtStatus);
            } else {
                session.update(gtStatus);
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
    
    public List<GtStatus> getAssetStatusList(List<String> businessUnitList, String RStatus, List<QueryCondition> query) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        if(!query.isEmpty() && query.size() > 0){
            conditions.addAll(query);
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "gtStatusCode"));
        return queryList(GtStatus.class, conditions, orderConditions);
    }
}
