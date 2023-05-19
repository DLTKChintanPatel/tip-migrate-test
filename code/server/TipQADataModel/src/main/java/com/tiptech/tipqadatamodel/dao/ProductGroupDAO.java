// LINT_TAG A09D4ACD554C482F50CC0BA50A3F70B3787305C9C66F20D6D8C1935147B0776D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductGroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductSubgroup;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */

@Repository(value = "ProductGroupDAO")
public class ProductGroupDAO extends BaseDAO{

    @Transactional
    public ChProductGroup getProductGroup(String productGroup, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getProductGroup(session, productGroup, buList);
    }

    public ChProductGroup getProductGroup(Session session, String productGroup, List<String> buList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChProductGroup> criteria = builder.createQuery(ChProductGroup.class);
        Root<ChProductGroup> root = criteria.from(ChProductGroup.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("productGroup"), productGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<ChProductGroup> rlist = session.createQuery(criteria).getResultList();
        ChProductGroup result = null;
        if (!rlist.isEmpty()) {
            result = rlist.get(0);
        }
        return result;
    }

    @Transactional
    public ChProductGroup getActiveProductGroup(String productGroup, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChProductGroup> criteria = builder.createQuery(ChProductGroup.class);
        Root<ChProductGroup> root = criteria.from(ChProductGroup.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("productGroup"), productGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<ChProductGroup> rlist = session.createQuery(criteria).getResultList();
        ChProductGroup result = null;
        if (!rlist.isEmpty()) {
            result = rlist.get(0);
        }
        return result;
    }

    @Transactional
    public ChProductSubgroup getProductSubgroup(String subGroup, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getProductSubgroup(session, subGroup, buList);
    }

    public ChProductSubgroup getProductSubgroup(Session session, String subGroup, List<String> buList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChProductSubgroup> criteria = builder.createQuery(ChProductSubgroup.class);
        Root<ChProductSubgroup> root = criteria.from(ChProductSubgroup.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("productSubgroup"), subGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<ChProductSubgroup> rlist = session.createQuery(criteria).getResultList();
        ChProductSubgroup result = null;
        if (!rlist.isEmpty()) {
            result = rlist.get(0);
        }
        return result;
    }

    @Transactional
    public ChProductSubgroup getActiveProductSubgroup(String subGroup, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChProductSubgroup> criteria = builder.createQuery(ChProductSubgroup.class);
        Root<ChProductSubgroup> root = criteria.from(ChProductSubgroup.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("productSubgroup"), subGroup));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<ChProductSubgroup> rlist = session.createQuery(criteria).getResultList();
        ChProductSubgroup result = null;
        if (!rlist.isEmpty()) {
            result = rlist.get(0);
        }
        return result;
    }

    @Transactional
    public List<ChProductGroup> getProductGroupList(String productGroup, String description, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        if(!StringHelper.isNullorEmpty(productGroup)){
            if(productGroup.contains("%") || productGroup.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "productGroup", productGroup));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "productGroup", productGroup));
            }
        }
        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "productGroupDesc", description));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "productGroupDesc", description));
            }
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        List<ChProductGroup> productGroupList = queryList(ChProductGroup.class, conditions, session);
        return productGroupList;
    }
    
    @Transactional
    public List<ChProductGroup> getProductGroupList(String productGroup, String description, String RStatus, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        return getProductGroupList(session, productGroup, description, RStatus, businessUnits);
    }

    public List<ChProductGroup> getProductGroupList(Session session, String productGroup, String description, String RStatus, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if(!StringHelper.isNullorEmpty(productGroup)){
            if(productGroup.contains("%") || productGroup.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "productGroup", productGroup));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "productGroup", productGroup));
            }
        }
        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "productGroupDesc", description));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "productGroupDesc", description));
            }
        }
        if(!StringHelper.isNullorEmpty(RStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "productGroup"));

        List<ChProductGroup> productGroupList = queryList(ChProductGroup.class, conditions, orders, session);
        return productGroupList;
    }
    
    @Transactional
    public List<ChProductSubgroup> getProductSubgroupList(String productSubgroup, String description, String RStatus, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        return getProductSubgroupList(session, productSubgroup, description, RStatus, businessUnits);
    }

    public List<ChProductSubgroup> getProductSubgroupList(Session session, String productSubgroup, String description, String RStatus, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();

        if(!StringHelper.isNullorEmpty(productSubgroup)){
            if(productSubgroup.contains("%") || productSubgroup.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "productSubgroup", productSubgroup));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "productSubgroup", productSubgroup));
            }
        }
        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "productSubgroupDesc", description));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "productSubgroupDesc", description));
            }
        }
        if(!StringHelper.isNullorEmpty(RStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        List<ChProductSubgroup> productSubgroupList = queryList(ChProductSubgroup.class, conditions, session);
        return productSubgroupList;
    }
    
    public void saveUpdateProductGroup(Session session, ChProductGroup productGroupRecord) {
        session.saveOrUpdate(productGroupRecord);
    }
    
    public void saveUpdateProductSubgroup(Session session, ChProductSubgroup productSubgroupRecord) {
        session.saveOrUpdate(productSubgroupRecord);
    }
    
    @Transactional
    public List<ChProductGroup> getProductGroupBasedOnChType(List<String> businessUnits, String chType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ChProductGroup.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(ChTypeToProductGroup.class);
        detachedCr.add(Restrictions.in("businessUnit", businessUnits));
        detachedCr.add(Restrictions.eq("chType", chType));
        detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("productGroup")));
        cr.add(Subqueries.propertyIn("productGroup", detachedCr));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("productGroup"));
        List<ChProductGroup> productGroupBasedOnChType = cr.list();   
        return productGroupBasedOnChType;
    }
    
    @Transactional
    public List<ChProductSubgroup> getProductSubGroupBasedOnChType(List<String> businessUnits, String chType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ChProductSubgroup.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(ChTypeToProductSubgroup.class);
        detachedCr.add(Restrictions.in("businessUnit", businessUnits));
        detachedCr.add(Restrictions.eq("chType", chType));
        detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("productSubgroup")));
        cr.add(Subqueries.propertyIn("productSubgroup", detachedCr));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("productSubgroup"));
        List<ChProductSubgroup> productSubGroupBasedOnChType = cr.list();   
        return productSubGroupBasedOnChType;
    }
    
    @Transactional
    public List<ChProductSubgroup> getProductSubGroupList(String productGroup, String description, List<String> businessUnits, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if(!StringHelper.isNullorEmpty(productGroup)){
            if(productGroup.contains("%") || productGroup.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "productSubgroup", productGroup));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "productSubgroup", productGroup));
            }
        }
        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "productSubgroupDesc", description));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "productSubgroupDesc", description));
            }
        }
        if(!StringHelper.isNullorEmpty(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "productSubgroup"));

        List<ChProductSubgroup> productSubGroupList = queryList(ChProductSubgroup.class, conditions, orders, session);
        return productSubGroupList;
    }
    
    public ChProductGroup getProductGroup(String value, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "productGroup", value));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(ChProductGroup.class, conditions);
    }

    public ChProductSubgroup getProductSubGroup(String value, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "productSubgroup", value));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(ChProductSubgroup.class, conditions);
    }
}
