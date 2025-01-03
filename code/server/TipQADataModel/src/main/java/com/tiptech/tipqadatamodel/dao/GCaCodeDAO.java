// LINT_TAG B9950C4552A58506B686FAE7F4124FCBEC67EFF27091DC3C4DE151A400B72F4C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import com.tiptech.tipqadatamodel.domain.GCaCode;

import java.util.ArrayList;
import java.util.List;

import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;

/**
 *
 * @author Anand
 */
@Repository(value = "GCaCodeDAO")
@Transactional
public class GCaCodeDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;


    public List<GCaCode> getCaCodeForCa (List<String> businessUnitList, String caType, String useCaToCa){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GCaCode> criteria = builder.createQuery(GCaCode.class);
        Root<GCaCode> root = criteria.from(GCaCode.class);
        List<Predicate> predicates = new ArrayList<>();

        if (useCaToCa.equalsIgnoreCase("T")) {
            Subquery<String> subquery = criteria.subquery(String.class);
            Root<CaTypeCaCdRel> subRoot = subquery.from(CaTypeCaCdRel.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnitList));
            subPredicates.add(builder.equal(subRoot.get("caType"), caType));
            subquery.select(subRoot.get("correctCode"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("correctCode"));
            predicates.add(builder.in(root.get("correctCode")).value(subquery));
        }

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("caTrace"), "T"));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GCaCode> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    public List<GCaCode> getCaCodeForNc (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncTrace","T"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GCaCode> CaCode = queryList(GCaCode.class, conditions, session);
        return CaCode;
    }
    
    public List<GCaCode> getCaCodeForCh(List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "chTrace","T"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GCaCode> CaCode = queryList(GCaCode.class, conditions, session);
        return CaCode;
    }

    public List<GCaCode> getGCaCodeList(List<String> correctCodeList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "correctCode", correctCodeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GCaCode.class, conditions);
    }

    public List<GCaCode> getGCaCodes(List<String> businessUnitList, String appliesTo, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, appliesTo, "T"));
        }
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        List<GCaCode> gCaCodes = queryList(GCaCode.class, conditions, session);
        return gCaCodes;
    }
}
