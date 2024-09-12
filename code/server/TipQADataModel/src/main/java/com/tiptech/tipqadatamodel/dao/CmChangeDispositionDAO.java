// LINT_TAG 5960D140DD84E75C8A0BF0FE773218354ED48698F990ADBD6BFE00E2F8C84EF6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "CmChangeDispositionDAO")
@Transactional
public class CmChangeDispositionDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public CmChangeDisposition getChangeDisposition (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CmChangeDisposition> criteria = builder.createQuery(CmChangeDisposition.class);
        Root<CmChangeDisposition> root = criteria.from(CmChangeDisposition.class);
        criteria.select(root).where(
                builder.equal(root.get("changeDisposition"), value),
                builder.in(root.get("businessUnit")).value(businessUnitList)
        );
        CmChangeDisposition cmChangeDisposition = session.createQuery(criteria).uniqueResult();
        return cmChangeDisposition;
    }
    
    public List<CmChangeDisposition> getChangeDispositions(String changeDisposition, String changeDispositionDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CmChangeDisposition> criteria = builder.createQuery(CmChangeDisposition.class);
        Root<CmChangeDisposition> root = criteria.from(CmChangeDisposition.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        if(!StringHelper.isNullorEmpty(RStatus)) {
            predicates.add(builder.equal(root.get("RStatus"), RStatus));
        } else {
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        if(!StringHelper.isNullorEmpty(changeDisposition)) {
            if(changeDisposition.contains("%") || changeDisposition.contains("_")){
                predicates.add(builder.like(root.get("changeDisposition"), changeDisposition));
            }else{
                predicates.add(builder.equal(root.get("changeDisposition"), changeDisposition));
            }
        }
        if(!StringHelper.isNullorEmpty(changeDispositionDesc)) {
            if(changeDispositionDesc.contains("%") || changeDispositionDesc.contains("_")){
                predicates.add(builder.like(root.get("changeDispositionDesc"), changeDispositionDesc));
            }else{
                predicates.add(builder.equal(root.get("changeDispositionDesc"), changeDispositionDesc));
            }
        }
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("changeDisposition")));
        List<CmChangeDisposition> changeDispositions = session.createQuery(criteria).list();
        
        return changeDispositions;
    } 
    
    public void updateSaveChangeDisposition(CmChangeDisposition changeDisposition, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(changeDisposition);
            }
            else{
                session.update(changeDisposition);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public List<CmChangeDisposition> getChangeDispositionList(List<String> changeDispositionList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "changeDisposition", changeDispositionList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(CmChangeDisposition.class, conditions);
    }
}
