// LINT_TAG 874318AD1E57FFD65B843B5A6BFFBB851FCDA232A375E78F896FA9DBF3672295
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GClassCodeDAO")
@Transactional
public class GClassCodeDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GClassCode> getClassCodeList (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GClassCode.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
//        ca.add(Restrictions.eq("RStatus","A"));
        List<GClassCode> response = ca.list(); 
        return response;
     }
     
    public List<GClassCode> getClassCodeList(String classification, String description, String classCriticalityCode, String RStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GClassCode> criteria = builder.createQuery(GClassCode.class);
        Root<GClassCode> root = criteria.from(GClassCode.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

        if(!StringHelper.isNullorEmpty(RStatus)){
            predicates.add(builder.equal(root.get("rStatus"), RStatus));
        }else{
            predicates.add(builder.equal(root.get("rStatus"), "A"));
        }
  
        if(!StringHelper.isNullorEmpty(classification)){
            if(classification.contains("%") || classification.contains("_")){
                predicates.add(builder.like(root.get("classification"), classification));
            }else{
                predicates.add(builder.equal(root.get("classification"), classification));
            }
        }
        
        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                predicates.add(builder.like(root.get("description"), description));
            }else{
                predicates.add(builder.equal(root.get("description"), description));
            }
        }
        
        if(!StringHelper.isNullorEmpty(classCriticalityCode)){
            predicates.add(builder.equal(root.get("classCriticalityCode"), classCriticalityCode));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GClassCode> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    public GClassCode getClassCode(String classification, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GClassCode> criteria = builder.createQuery(GClassCode.class);
        Root<GClassCode> root = criteria.from(GClassCode.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("classification"), classification));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GClassCode response = (GClassCode) session.createQuery(criteria).getResultList();

        return response;
    }
        
}
