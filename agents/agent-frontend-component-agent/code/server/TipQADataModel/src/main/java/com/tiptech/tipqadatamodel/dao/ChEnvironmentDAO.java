// LINT_TAG 62F11D925217297887E9950799F2DE9B997BE1ACE50C94E86E97B3C466609C3B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChEnvironment;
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

@Repository(value = "ChEnvironmentDAO")
@Transactional
public class ChEnvironmentDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public ChEnvironment getChEnvironment(String sourceCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEnvironment> criteria = builder.createQuery(ChEnvironment.class);
        Root<ChEnvironment> root = criteria.from(ChEnvironment.class);
        criteria.select(root).where(
            builder.equal(root.get("environment"), sourceCode),
            builder.in(root.get("businessUnit")).value(businessUnits)
        );
        ChEnvironment chEnvironment = session.createQuery(criteria).uniqueResult();
        return chEnvironment;
    } 
    
    public List<ChEnvironment> getChEnvironment(List<String> businessUnits, String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEnvironment> criteria = builder.createQuery(ChEnvironment.class);
        Root<ChEnvironment> root = criteria.from(ChEnvironment.class);
        criteria.select(root).where(
            builder.in(root.get("businessUnit")).value(businessUnits),
            builder.equal(root.get("RStatus"), RStatus)
        );
        List<ChEnvironment> chEnvironment = session.createQuery(criteria).getResultList();
        return chEnvironment;
    } 

    public ChEnvironment getEnvironment(String environment, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEnvironment> criteria = builder.createQuery(ChEnvironment.class);
        Root<ChEnvironment> root = criteria.from(ChEnvironment.class);
        criteria.select(root).where(
            builder.equal(root.get("environment"), environment),
            builder.in(root.get("businessUnit")).value(businessUnitList)
        );
        ChEnvironment environmentRecord = session.createQuery(criteria).uniqueResult();
        return environmentRecord;
    }
    
    public List<ChEnvironment> getEnvironmentList(String environment, String environmentDesc, String rStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEnvironment> criteria = builder.createQuery(ChEnvironment.class);
        Root<ChEnvironment> root = criteria.from(ChEnvironment.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        if(!StringHelper.isNullorEmpty(environment)){
            if(environment.contains("%") || environment.contains("_")){
                predicates.add(builder.like(root.get("environment"), environment));
            }else{
                predicates.add(builder.equal(root.get("environment"), environment));
            }
        }
        
        if(!StringHelper.isNullorEmpty(environmentDesc)){
            if(environmentDesc.contains("%") || environmentDesc.contains("_")){
                predicates.add(builder.like(root.get("environmentDesc"), environmentDesc));
            }else{
                predicates.add(builder.equal(root.get("environmentDesc"), environmentDesc));
            }
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChEnvironment> environmentList = session.createQuery(criteria).getResultList();
        return environmentList;
    }
}
