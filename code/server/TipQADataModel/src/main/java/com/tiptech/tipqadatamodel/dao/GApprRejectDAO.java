// LINT_TAG F674D75C6EAC917D2CBE1DA1CD925A1F909425D3A4AE8AA129D3F5C38B428434
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GApprReject;
import com.tiptech.tipqadatamodel.domain.ZNextId;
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
 * @author Anand
 */
@Repository(value = "GApprRejectDAO")
@Transactional
public class GApprRejectDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public GApprReject getApprReject(String apprRejectReason, String businessUnit) {
        return getApprReject(sessionFactory.getCurrentSession(), apprRejectReason, businessUnit);
    }

    public GApprReject getApprReject(Session session, String apprRejectReason, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "apprRejectReason", apprRejectReason));
        GApprReject apprReject = querySingle(session, GApprReject.class, conditions);
        return apprReject;
    }

    @Transactional
    public List<GApprReject> getApprRejectList(List<String> businessUnitList, String apprRejectReason, String apprRejectDesc, String moduleType) {
        return getApprRejectList(sessionFactory.getCurrentSession(), businessUnitList, apprRejectReason, apprRejectDesc, moduleType);
    }

    public List<GApprReject> getApprRejectList(Session session, List<String> businessUnitList, String apprRejectReason, String apprRejectDesc, String moduleType){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!StringHelper.isNullorEmpty(moduleType)){
           switch (moduleType){
               case "CA":
                   conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "T"));
                   break;
               case "CH":
                   conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCh", "T"));
                   break;
               case "DM":
                   conditions.add(new QueryCondition(ConditionType.EQ, "appliesToDm", "T"));
                   break;
               case "NC":
                   conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc", "T"));
                   break;
               default: break;
           }
        }
        if(!StringHelper.isNullorEmpty(apprRejectReason)){
           if(apprRejectReason.contains("%") || apprRejectReason.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "apprRejectReason", apprRejectReason));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "apprRejectReason", apprRejectReason));
           }
        }
        if(!StringHelper.isNullorEmpty(apprRejectDesc)){
           if(apprRejectDesc.contains("%") || apprRejectDesc.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "apprRejectDesc", apprRejectDesc));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "apprRejectDesc", apprRejectDesc));
           }
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "apprRejectReason"));
        List<GApprReject> apprRejectList  = queryList(GApprReject.class, conditions, orders, session);
        return apprRejectList;
    }

    @Transactional
    public List<GApprReject> getApprRejectList(GApprReject apprReject, String rStatus, List<String> businessUnitList) {
        return getApprRejectList(sessionFactory.getCurrentSession(), apprReject, rStatus, businessUnitList);
    }

    public List<GApprReject> getApprRejectList(Session session, GApprReject apprReject, String rStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
 
        if(!StringHelper.isNullorEmpty(apprReject.getApprRejectReason())){
           if(apprReject.getApprRejectReason().contains("%") || apprReject.getApprRejectReason().contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "apprRejectReason", apprReject.getApprRejectReason()));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "apprRejectReason", apprReject.getApprRejectReason()));
           }
        }
        if(!StringHelper.isNullorEmpty(apprReject.getApprRejectDesc())){
           if(apprReject.getApprRejectDesc().contains("%") || apprReject.getApprRejectDesc().contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "apprRejectDesc", apprReject.getApprRejectDesc()));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "apprRejectDesc", apprReject.getApprRejectDesc()));
           }
        }
        if(!StringHelper.isNullorEmpty(apprReject.getAppliesToCa())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", apprReject.getAppliesToCa()));
        }
        if(!StringHelper.isNullorEmpty(apprReject.getAppliesToCh())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCh", apprReject.getAppliesToCh()));
        }
        if(!StringHelper.isNullorEmpty(apprReject.getAppliesToDm())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToDm", apprReject.getAppliesToDm()));
        }
        if(!StringHelper.isNullorEmpty(apprReject.getAppliesToNc())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc", apprReject.getAppliesToNc()));
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "apprRejectReason"));
        List<GApprReject> apprRejectsList  = queryList(GApprReject.class, conditions, orders, session);
        return apprRejectsList;
     }
    
    public void updateSaveApprReject(GApprReject apprReject, boolean isNew) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId zNextIdGApprReject = null;
        if(isNew){
            zNextIdGApprReject = getNext("G_APPR_REJECT", apprReject.getBusinessUnit(), "G_APPR_REJECT_PK");
            apprReject.setgApprRejectPk(zNextIdGApprReject.getNextId());
        }
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNew){
                apprReject.setRStatus("A");
                session.save(apprReject);
            }
            else{
                session.update(apprReject);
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
}
