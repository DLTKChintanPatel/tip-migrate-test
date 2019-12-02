// LINT_TAG 924C114728686D35862DA739C0265338DFF1013691ED878ABDA625DD4796A104
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GActionCodes;
import com.tiptech.tipqadatamodel.dto.ActionCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ActionCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "GActionDAO")
@Transactional
public class GActionCodeDAO {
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
    
    public void updateSaveActionCode(GActionCodes actionCode, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if(isNew) {
            actionCode.setRStatus("A");
            session.save(actionCode);
        } else {
            session.update(actionCode);
        }
    }
    
    public BaseDTO deleteOrReactivateActionCode(ActionCodeDeleteOrReactivateRequestDTO request) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GActionCodes> criteria = builder.createQuery(GActionCodes.class);
        Root<GActionCodes> root = criteria.from(GActionCodes.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("businessUnit"), request.getBusinessUnit()));
        predicates.add(builder.equal(root.get("actionCode"), request.getActionCode()));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GActionCodes> recordList = session.createQuery(criteria).getResultList();
        if(!isNull(recordList) && !recordList.isEmpty()) {
            GActionCodes record = recordList.get(0);
            if("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            record.setDateRevised(request.getDateRevised());
            record.setRevisedBy(request.getRevisedBy());
            session.update(record);
        } else {
            response.setMessage("ACTION_CODE_NOT_FOUND");
            response.setMessageType(MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
