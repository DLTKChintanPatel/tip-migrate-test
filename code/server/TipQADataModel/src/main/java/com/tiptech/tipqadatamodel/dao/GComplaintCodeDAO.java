// LINT_TAG EDB29C8593F82FA96F8158DE1A576B63B9708D1A45192CCFA022116E59F8D2D7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChTypeToComplaint;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */

@Repository(value = "GComplaintCodeDAO")
@Transactional
public class GComplaintCodeDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GComplaintCode getComplaintCode (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "complaintCode", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        
        GComplaintCode complaintCode = querySingle(session, GComplaintCode.class, conditions);
        return complaintCode;
    }

    public GComplaintCode getActiveComplaintCode (String value, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "complaintCode", value));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(GComplaintCode.class, conditions);
    }

    public List<GComplaintCode> getComplaintCodeBasedOnChType(List<String> businessUnits, String chType){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GComplaintCode> criteria = builder.createQuery(GComplaintCode.class);
        Root<GComplaintCode> root = criteria.from(GComplaintCode.class);
        List<Predicate> predicates = new ArrayList<>();

        Subquery<String> subquery = criteria.subquery(String.class);
        Root<ChTypeToComplaint> subRoot = subquery.from(ChTypeToComplaint.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
        subPredicates.add(builder.equal(subRoot.get("chType"), chType));
        subquery.select(subRoot.get("complaintCode"))
                .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                .groupBy(subRoot.get("complaintCode"));
        predicates.add(builder.in(root.get("complaintCode")).value(subquery));

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("complaintCode")));
        List<GComplaintCode> complaintCodeBasedOnChType = session.createQuery(criteria).getResultList();

        return complaintCodeBasedOnChType;
    }
    
    public List<GComplaintCode> getComplaintCodes(String complaintCode, String complaintDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(complaintCode)){
            if(complaintCode.contains("%") || complaintCode.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "complaintCode", complaintCode));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "complaintCode", complaintCode));
            }
        }
        
        if(!StringHelper.isNullorEmpty(complaintDesc)){
            if(complaintDesc.contains("%") || complaintDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "complaintDesc", complaintDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "complaintDesc", complaintDesc));
            }
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "complaintCode"));
        List<GComplaintCode> complaintCodes = queryList(GComplaintCode.class, conditions, orders, session);
        
        return complaintCodes;
    } 
    
    public void updateSaveComplaintCode(GComplaintCode complaintCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                complaintCode.setRStatus("A");
                session.save(complaintCode);
            }
            else{
                session.update(complaintCode);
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

    public List<GComplaintCode> getGComplaintCodeList(List<String> complaintCodeList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "complaintCode", complaintCodeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GComplaintCode.class, conditions);
    }
}
