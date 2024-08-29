// LINT_TAG 5EB40F09C78235752893F6183BEA9562133E6D0B64400AFB28B5C119119A9F24
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemAudit;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author Anand
 */
@Repository(value = "RiPoLineItemDAO")
public class RiPoLineItemDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public RiPoLineItem getSiRecordsForPO(List<String> businessUnitList, String poNumber, long poLine, String PoLineNumSi, long releaseNum) {
        Session session = sessionFactory.getCurrentSession();
        return getSiRecordsForPO(session, businessUnitList, poNumber, poLine, PoLineNumSi, releaseNum);
    }
    
    @Transactional
    public RiPoLineItem getSiRecordsForPOWithSupplier(String businessUnit, String poNumber, long poLine, long releaseNum, String supplier) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        RiPoLineItem siRecords = querySingle(session, RiPoLineItem.class, conditions);
        return siRecords;
    }
    
    @Transactional
    public List<RiPoLineItem> getSiRecordsForPoLineAndPoLineNum(String businessUnit, String poNumber, long poLine) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<RiPoLineItem> siRecords = queryList(RiPoLineItem.class, conditions, session);
        return siRecords;
    }

    public RiPoLineItem getSiRecordsForPO(Session session, List<String> businessUnits, String poNumber, long poLine, String PoLineNumSi, long releaseNum) {
        List<QueryCondition> conditions = new ArrayList<>();

        // conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if("T".equals(PoLineNumSi) || poLine != 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        }

        RiPoLineItem siRecords = null;
        List<RiPoLineItem> siRecordList = queryList(RiPoLineItem.class, conditions, session);
        if(siRecordList != null && !siRecordList.isEmpty()) {
            siRecords = siRecordList.get(0);
        }
        return siRecords;
    }


    public RiPoLineItem getPORecordsWithoutPOLineAndReleaseNum ( List<String> businessUnits, String poNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        RiPoLineItem poRecord = null;
        List<RiPoLineItem> poRecordList = queryList(RiPoLineItem.class, conditions);
        if(poRecordList != null && !poRecordList.isEmpty()) {
            poRecord = poRecordList.get(0);
        }
        return poRecord;
    }

    public RiPoLineItem getLineItem(Session session, Long releaseNum, String businessUnit, String poNumber, Long lineNumber) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiPoLineItem> criteria = builder.createQuery(RiPoLineItem.class);
        Root<RiPoLineItem> root = criteria.from(RiPoLineItem.class);

        final List<Predicate> predicates = new ArrayList<>(4);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if(releaseNum != null) {
            predicates.add(builder.equal(root.get("releaseNum"), releaseNum));
        }
        predicates.add(builder.equal(root.get("poNumber"), poNumber));
        predicates.add(builder.equal(root.get("poLine"), lineNumber));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<RiPoLineItem> list = session.createQuery(criteria).getResultList();
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
    
    public Boolean saveOrUpdatePOLine (Object object) {
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            RiPoLineItemAudit hist = new RiPoLineItemAudit();
            BeanUtils.copyProperties(object, hist);
            session.saveOrUpdate(object);
            session.save(hist);
            tx.commit();
            isSuccess = true;

        } catch (Exception e){
            if(tx != null){
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess ;  
    }

}
