// LINT_TAG 48ECB71FEAAB6D2FA0E6FECECDCCF4B2C56E9ECF8D4A1B95AA6667CC803F3790
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ChCostWorkTypeDAO")
@Transactional
public class ChCostWorkTypeDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public ChCostWorkType getCostWorkType(String sourceCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCostWorkType> criteria = builder.createQuery(ChCostWorkType.class);
        Root<ChCostWorkType> root = criteria.from(ChCostWorkType.class);
        criteria.select(root).where(
            builder.equal(root.get("costWorkType"), sourceCode),
            builder.in(root.get("businessUnit")).value(businessUnits),
                builder.equal(root.get("RStatus"), "A")
        );
        ChCostWorkType chCostWorkType = session.createQuery(criteria).uniqueResult();
        return chCostWorkType;
    } 
    
    public List<ChCostWorkType> getCostWorkType(List<String> businessUnits, String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCostWorkType> criteria = builder.createQuery(ChCostWorkType.class);
        Root<ChCostWorkType> root = criteria.from(ChCostWorkType.class);
        criteria.select(root).where(
            builder.in(root.get("businessUnit")).value(businessUnits),
            builder.equal(root.get("RStatus"), RStatus)
        );
        List<ChCostWorkType> chCostWorkType = session.createQuery(criteria).getResultList();
        return chCostWorkType;
    } 
    
    public List<ChCostWorkType> getCostWorkTypeList(ChCostWorkType chCostWorkType, List<String> businessUnitList, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCostWorkType> criteria = builder.createQuery(ChCostWorkType.class);
        Root<ChCostWorkType> root = criteria.from(ChCostWorkType.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        if(!StringHelper.isNullorEmpty(chCostWorkType.getCostWorkType())){
            if(chCostWorkType.getCostWorkType().contains("%") || chCostWorkType.getCostWorkType().contains("_")){
                predicates.add(builder.like(root.get("costWorkType"), chCostWorkType.getCostWorkType()));
            }else{
                predicates.add(builder.equal(root.get("costWorkType"), chCostWorkType.getCostWorkType()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(chCostWorkType.getCostWorkTypeDesc())){
            if(chCostWorkType.getCostWorkTypeDesc().contains("%") || chCostWorkType.getCostWorkTypeDesc().contains("_")){
                predicates.add(builder.like(root.get("costWorkTypeDesc"), chCostWorkType.getCostWorkTypeDesc()));
            }else{
                predicates.add(builder.equal(root.get("costWorkTypeDesc"), chCostWorkType.getCostWorkTypeDesc()));
            }
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChCostWorkType> chCostWorkTypeList = session.createQuery(criteria).getResultList();
        return chCostWorkTypeList;
    }

}
