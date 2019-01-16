// LINT_TAG 9C60DBA7380D4674BB2F346EF1A6B69B04B37E17F47889454C4EE1242FD086FD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ChSourceDAO")
@Transactional
public class ChSourceDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public ChSource getChSource(String sourceCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        criteria.select(root).where(
            builder.equal(root.get("sourceCode"), sourceCode),
            builder.in(root.get("businessUnit")).value(businessUnits)
        );
        ChSource chSource = session.createQuery(criteria).uniqueResult();
        return chSource;
    } 
    
    public List<ChSource> getChSource(List<String> businessUnits, String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        criteria.select(root).where(
            builder.in(root.get("businessUnit")).value(businessUnits),
            builder.equal(root.get("RStatus"), RStatus)
        );
        List<ChSource> chSource = session.createQuery(criteria).getResultList();
        return chSource;
    } 
    
    public ChSource getSourceCode(String sourceCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        criteria.select(root).where(
            builder.equal(root.get("sourceCode"), sourceCode),
            builder.in(root.get("businessUnit")).value(businessUnitList)
        );
        ChSource chSource = session.createQuery(criteria).uniqueResult();
        return chSource;
    }
    
    public List<ChSource> getSourceCodeList(String sourceCode, String sourceDesc, String rStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        if(!StringHelper.isNullorEmpty(sourceCode)){
            if(sourceCode.contains("%") || sourceCode.contains("_")){
                predicates.add(builder.like(root.get("sourceCode"), sourceCode));
            }else{
                predicates.add(builder.equal(root.get("sourceCode"), sourceCode));
            }
        }
        
        if(!StringHelper.isNullorEmpty(sourceDesc)){
            if(sourceDesc.contains("%") || sourceDesc.contains("_")){
                predicates.add(builder.like(root.get("sourceDesc"), sourceDesc));
            }else{
                predicates.add(builder.equal(root.get("sourceDesc"), sourceDesc));
            }
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChSource> chSourceList = session.createQuery(criteria).getResultList();
        return chSourceList;
    }
}
