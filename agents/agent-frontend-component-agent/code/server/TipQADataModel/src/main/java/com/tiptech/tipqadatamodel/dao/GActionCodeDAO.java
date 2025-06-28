// LINT_TAG FD89BE6CA1A44192C95AF4B6662D792DF53C5DDD041A8D7F4BE7CDE688B59C3A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GActionCodes;
import com.tiptech.tipqadatamodel.dto.ActionCodeListRequestDTO;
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
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */

@Repository(value = "GActionDAO")
@Transactional
public class GActionCodeDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;    
    
    public List<GActionCodes> listActionCodes(List<String> businessUnits, ActionCodeListRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GActionCodes> criteria = builder.createQuery(GActionCodes.class);
        Root<GActionCodes> root = criteria.from(GActionCodes.class);
        final List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        
        if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), req.getRStatus()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getIsReplacementAction())) {
            predicates.add(builder.equal(root.get("isReplacementAction"), req.getIsReplacementAction()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getActionCode())){
            if(req.getActionCode().contains("%") || req.getActionCode().contains("_")){
                predicates.add(builder.like(root.get("actionCode"), req.getActionCode()));
            }else{
                predicates.add(builder.equal(root.get("actionCode"), req.getActionCode()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getActionCodeDesc())){
            if(req.getActionCodeDesc().contains("%") || req.getActionCodeDesc().contains("_")){
                predicates.add(builder.like(root.get("actionCodeDesc"), req.getActionCodeDesc()));
            }else{
                predicates.add(builder.equal(root.get("actionCodeDesc"), req.getActionCodeDesc()));
            }
        }
        
        criteria.orderBy(builder.asc(root.get("actionCode")));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GActionCodes> actionCodes = session.createQuery(criteria).getResultList();
        if(isNull(actionCodes)) {
            return new ArrayList<>();
        } else {
            return actionCodes;
        }
    }
    
    public GActionCodes getActionCode(String actionCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "actionCode", actionCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GActionCodes.class, conditions);
    }
    
    public void updateSaveActionCode(GActionCodes actionCode, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if(isNew) {
            actionCode.setRStatus("A");
            session.save(actionCode);
        } else {
            session.update(actionCode);
        }
    }
    
}
