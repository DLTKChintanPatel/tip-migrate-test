// LINT_TAG 11BF5D223BCF10EBE4013BD852EBA643F48095205089D89F0F7D3CCDCB99FD5A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GContractLocationRel;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.dto.FindFormLocationCodeRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.*;

/**
 *
 * @author mob
 */

@Repository(value = "LocationDAO")
public class LocationDAO extends BaseDAO{
    
    /**
     *
     * @param location
     * @param businessUnits
     * @return Location record
     */
    @Transactional
    public GLocationCodes getLocation(String location, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "locateCode", location));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return querySingle(session, GLocationCodes.class, conditions);
    }
    
    /**
     *
     * @param businessUnits
     * @return List of Location Codes for Asset Management (GT) for now!
     */
    @Transactional
    public List<GLocationCodes> getLocationCodes(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        conditions.add(new QueryCondition(ConditionType.EQ, "appliesToGt", "T"));

        List<GLocationCodes> locationCodes = queryList(GLocationCodes.class, conditions, session);
        return locationCodes;
    }
    
    @Transactional
    public GLocationCodes getLocationCodeByModule(List<String> businessUnits, String module, String locateCode) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "locateCode", locateCode));

        if(!StringHelper.isNullorEmpty(module)){
            conditions.add(new QueryCondition(ConditionType.EQ, StringHelper.formatAppliesTo(module), "T"));
        }

        GLocationCodes locationCodes = querySingle(session, GLocationCodes.class, conditions);
        return locationCodes;
    }
    
    @Transactional
    public List<GLocationCodes> getLocationCodesBasedOnModule(List<String> businessUnits, String module) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        if(!StringHelper.isNullorEmpty(module)){
            conditions.add(new QueryCondition(ConditionType.EQ, StringHelper.formatAppliesTo(module), "T"));
        }

        List<GLocationCodes> locationCodes = queryList(GLocationCodes.class, conditions, session);
        return locationCodes;
    }
    
    @Transactional
    public List<GLocationCodes> getLocationCodesPerModule(List<String> businessUnits, FindFormLocationCodeRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        return getLocationCodesPerModule(session, businessUnits, req);
    }
    
    public List<GLocationCodes> getLocationCodesPerModule(Session session, List<String> businessUnits, FindFormLocationCodeRequestDTO req) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GLocationCodes> criteria = builder.createQuery(GLocationCodes.class);
        Root<GLocationCodes> root = criteria.from(GLocationCodes.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        
        if ("T".equals(req.getUseContractToLocation())) {
            Subquery<String> subquery = criteria.subquery(String.class);
            Root<GContractLocationRel> subRoot = subquery.from(GContractLocationRel.class);

            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
            subPredicates.add(builder.equal(subRoot.get("contract"), req.getContract()));

            subquery.select(subRoot.get("locateCode"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("locateCode"));
            predicates.add(builder.in(root.get("locateCode")).value(subquery));
        }
        
        if(!StringHelper.isNullorEmpty(req.getModuleType())){
            predicates.add(builder.equal(root.get(StringHelper.formatAppliesTo(req.getModuleType())), "T"));
        }
        if(!StringHelper.isNullorEmpty(req.getLocationCode())){
            String locCode = req.getLocationCode();
            if((locCode.contains("%") || locCode.contains("_")) && !req.isIgnoreLikeOp()) {
                predicates.add(builder.like(root.get("locateCode"), locCode));
            } else {
                predicates.add(builder.equal(root.get("locateCode"), locCode));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            predicates.add(builder.equal(root.get("locateCodeDesc"), req.getDescription()));
        }
        if(!StringHelper.isNullorEmpty(req.getPrimaryContact())){
            predicates.add(builder.equal(root.get("primaryLocationContact"), req.getPrimaryContact()));
        }
        if(!StringHelper.isNullorEmpty(req.getSecondaryContact())){
            predicates.add(builder.equal(root.get("secondaryLocationContact"), req.getSecondaryContact()));
        }
        if(!StringHelper.isNullorEmpty(req.getAlternateContact())){
            predicates.add(builder.equal(root.get("alternateLocationContact"), req.getAlternateContact()));
        }
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("locateCode")));
        List<GLocationCodes> locationCodes = session.createQuery(criteria).getResultList();
        return locationCodes;     
    }
}
