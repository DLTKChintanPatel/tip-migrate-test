// LINT_TAG 2F9809238720694763FA9DF0C409E53568E4CABDA78A74B4A4D9DDC440D2A6F2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.dto.AssetStatusRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStatus.class);

        if (!StringHelper.isNullorEmpty(req.getGtStatusCode())) {
            if (req.getGtStatusCode().contains("%") || req.getGtStatusCode().contains("_")) {
                cr.add(Restrictions.like("gtStatusCode", req.getGtStatusCode()));
            } else {
                cr.add(Restrictions.eq("gtStatusCode", req.getGtStatusCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getStatusDesc())) {
            if (req.getStatusDesc().contains("%") || req.getStatusDesc().contains("_")) {
                cr.add(Restrictions.like("statusDesc", req.getStatusDesc()));
            } else {
                cr.add(Restrictions.eq("statusDesc", req.getGtStatusCode()));
            }
        }
        if ("T".equals(req.getPreventModUsage())) {
            cr.add(Restrictions.eq("preventModUsage", "T"));
        } else if ("F".equals(req.getPreventModUsage())) {
            cr.add(Restrictions.eq("preventModUsage", "F"));
        }
        if ("T".equals(req.getPreventTransChkOut())) {
            cr.add(Restrictions.eq("preventTransChkOut", "T"));
        } else if ("F".equals(req.getPreventTransChkOut())) {
            cr.add(Restrictions.eq("preventTransChkOut", "F"));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if ("T".equals(req.getRecalcCalDueChkOutEmp())) {
            cr.add(Restrictions.eq("recalcCalDueChkOutEmp", "T"));
        } else if ("F".equals(req.getRecalcCalDueChkOutEmp())) {
            cr.add(Restrictions.eq("recalcCalDueChkOutEmp", "F"));
        }
        if ("T".equals(req.getRecalcCalDueChkOutSup())) {
            cr.add(Restrictions.eq("recalcCalDueChkOutSup", "T"));
        } else if ("F".equals(req.getRecalcCalDueChkOutSup())) {
            cr.add(Restrictions.eq("recalcCalDueChkOutSup", "F"));
        }
        if ("T".equals(req.getRecalcCalDueTransOut())) {
            cr.add(Restrictions.eq("recalcCalDueTransOut", "T"));
        } else if ("F".equals(req.getRecalcCalDueTransOut())) {
            cr.add(Restrictions.eq("recalcCalDueTransOut", "F"));
        }
        if (!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
        if ("T".equals(req.getPreventToolsFromReport())) {
            cr.add(Restrictions.eq("preventToolsFromReport", "T"));
        } else if ("F".equals(req.getPreventToolsFromReport())) {
            cr.add(Restrictions.eq("preventToolsFromReport", "F"));
        }
        cr.addOrder(Order.asc("gtStatusCode"));
        List<GtStatus> list = cr.list();
        return list;

    }

    public GtStatus getAssetStatus(String gtStatusCode,String rstatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStatus.class);
        cr.add(Restrictions.eq("gtStatusCode", gtStatusCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rstatus));
        GtStatus response = (GtStatus) cr.uniqueResult();
        return response;
    }
    
    public GtStatus duplicateAssetStatus(String gtStatusCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStatus.class);
        cr.add(Restrictions.eq("gtStatusCode", gtStatusCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtStatus response = (GtStatus) cr.uniqueResult();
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
