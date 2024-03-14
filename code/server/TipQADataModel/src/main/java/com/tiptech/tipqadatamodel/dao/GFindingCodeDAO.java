// LINT_TAG BC87B56DF4817C519B8B5AF0BB8447791524D6A8401EA129A6A6F9850B6ACB34
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GFindingCodes;
import com.tiptech.tipqadatamodel.dto.FindingCodeListRequestDTO;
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
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */

@Repository(value = "GFindingDAO")
@Transactional
public class GFindingCodeDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;    
    
    public List<GFindingCodes> listFindingCodes(List<String> businessUnits, FindingCodeListRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GFindingCodes> criteria = builder.createQuery(GFindingCodes.class);
        Root<GFindingCodes> root = criteria.from(GFindingCodes.class);
        final List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        
        if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), req.getRStatus()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getIsReplacementFinding())) {
            predicates.add(builder.equal(root.get("isReplacementFinding"), req.getIsReplacementFinding()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getIsDfltReplacementFinding())) {
            predicates.add(builder.equal(root.get("isDfltReplacementFinding"), req.getIsDfltReplacementFinding()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getFindingCode())){
            if(req.getFindingCode().contains("%") || req.getFindingCode().contains("_")){
                predicates.add(builder.like(root.get("findingCode"), req.getFindingCode()));
            }else{
                predicates.add(builder.equal(root.get("findingCode"), req.getFindingCode()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getFindingCodeDesc())){
            if(req.getFindingCodeDesc().contains("%") || req.getFindingCodeDesc().contains("_")){
                predicates.add(builder.like(root.get("findingCodeDesc"), req.getFindingCodeDesc()));
            }else{
                predicates.add(builder.equal(root.get("findingCodeDesc"), req.getFindingCodeDesc()));
            }
        }
        
        criteria.orderBy(builder.asc(root.get("findingCode")));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GFindingCodes> findingCodes = session.createQuery(criteria).getResultList();
        if(isNull(findingCodes)) {
            return new ArrayList<>();
        } else {
            return findingCodes;
        }
    }

    public GFindingCodes getFindingCode(String businessUnit, String code) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "findingCode", code));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GFindingCodes.class, conditions);
    }
    
    public void updateSaveFindingCode(GFindingCodes findingCode, boolean isNew) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        findingCode.setDateRevised(dateUtils.getCurrentUTCDate());
        if(isNew) {
            findingCode.setRStatus("A");
            session.save(findingCode);
        } else {
            session.update(findingCode);
        }
    }
    
}
