// LINT_TAG F40294F22FAE6600C43215610B33A7DE22AD91CC4AF91E4425D563ADA663269
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgGtCalResult;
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


@Repository(value = "StgGtCalResultDAO")
public class StgGtCalResultDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public List<StgGtCalResult> getStgCalResultByCalRecord(String businessUnit, Long calRecordId) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgGtCalResult> criteria = builder.createQuery(StgGtCalResult.class);
        Root<StgGtCalResult> root = criteria.from(StgGtCalResult.class);
        criteria.orderBy(builder.asc(root.get("stgGtCalResultId")));
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("stgGtCalRecordId"), calRecordId));

        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])));
        
        List<StgGtCalResult> stgGtCalResultList = session.createQuery(criteria).getResultList();
        return stgGtCalResultList;
    }
}
