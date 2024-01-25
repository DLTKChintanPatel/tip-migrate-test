// LINT_TAG 8CA8567152EC007E3B09A8582E6BD129F7660058EF7CBCB2B3FF4EA8B5B48F2D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author rs
 */

@Repository(value = "ChTypeDAO")
@Transactional
public class ChTypeDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public ChType getChType( String type, long typeRev, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (typeRev > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "chType", type));

        return querySingle(ChType.class, conditions);
    }
    
    public List<ChType> getChTypesToCreate(List<String> chTypesToCreate, List<String> businessUnitList) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if (chTypesToCreate.size() > 0) {
            conditions.add(new QueryCondition(ConditionType.IN, "chType", chTypesToCreate));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "chType"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "typeOrder"));
        List<ChType> chTypes = queryList(ChType.class, conditions, orders);

        return chTypes;
    }
    
    public List<ChType> getChTypeList(String chType, String rStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChType> criteria = builder.createQuery(ChType.class);
        Root<ChType> root = criteria.from(ChType.class);
        List<Predicate> predicates = new ArrayList<>(2);
        
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!isNullorEmpty(chType)) {
            predicates.add(builder.like(root.get("chType"), chType));
        }
        
        if(!isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChType> chTypeList = session.createQuery(criteria).getResultList();
        return chTypeList;
    }

    public List<ChType> getAllChTypeList(List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChType> criteria = builder.createQuery(ChType.class);
        Root<ChType> root = criteria.from(ChType.class);
        List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.in(root.get("businessUnit")).value(buList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
                builder.asc(root.get("chType")),
                builder.desc(root.get("typeRev"))
        );

        List<ChType> chTypeList = new ArrayList<>();
        String lstType = "";
        List<ChType> tmpList = session.createQuery(criteria).getResultList();
        for (ChType item : tmpList) {
            if (!lstType.equals(item.getChType())) {
                chTypeList.add(item);
                lstType = item.getChType();
            }
        }

        return chTypeList;
    }
    
    public List<ChType> getChTypeHistory(String chType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChType> criteria = builder.createQuery(ChType.class);
        Root<ChType> root = criteria.from(ChType.class);
        List<Predicate> predicates = new ArrayList<>(2);
        
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!isNullorEmpty(chType)) {
            predicates.add(builder.like(root.get("chType"), chType));
        }
        
        criteria.orderBy(builder.desc(root.get("typeRev")));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChType> chTypeList = session.createQuery(criteria).getResultList();
        return chTypeList;
    }

    public List<ChType> getChTypeList(List<String> typeList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "chType", typeList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(ChType.class, conditions);
    }

    public <T> List<T> getChTypeRelData(List<String> chTypeList, List<String> businessUnitList, Class<T> className) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "chType", chTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(className, conditions);
    }

    public Map<String, RecordIdentityInfo> getMaxRevChTypeIdentity(List<String> chTypes, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT MAX(TYPE_REV) AS MAXREV, CH_TYPE, BUSINESS_UNIT, MAX(CH_TYPE_KEY) AS TYPEKEY FROM CH_TYPE WHERE CH_TYPE IN :chTypes AND BUSINESS_UNIT IN :businessUnitList GROUP BY CH_TYPE, BUSINESS_UNIT");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.addScalar("CH_TYPE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.addScalar("TYPEKEY", StandardBasicTypes.LONG);
        query.setParameterList("chTypes", chTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for (Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L : (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            identityInfo.setTypeKey(element[3] == null ? 0L : (Long)element[3]);
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }

    public <T> void deleteChTypeRelations(List<String> businessUnitList, String chType, String typeField, Class<T> className) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, typeField, chType));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
            List<T> relations = queryList(className, conditions, session);
            if (relations != null && !relations.isEmpty()) {
                for (T record: relations) {
                    session.delete(record);
                }
            }
            tx.commit();
        } catch (Exception ex) {
            if (tx != null) {
                tx.rollback();
            }
            ex.printStackTrace();
        } finally {
            session.close();
        }
    }
}
