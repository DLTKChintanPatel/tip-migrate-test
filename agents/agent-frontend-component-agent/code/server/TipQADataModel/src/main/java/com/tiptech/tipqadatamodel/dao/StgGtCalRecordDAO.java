// LINT_TAG D5ACFE6122B8B5AFC1445C20E63EEBE8B210AF2AA9C658997E485B947E0F9ADB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgGtCalRecord;
import java.util.ArrayList;
import java.util.List;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

import com.tiptech.tipqadatamodel.domain.StgGtCalResult;
import com.tiptech.tipqadatamodel.domain.StgGtCalStdUsed;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;


@Repository(value = "StgGtCalRecordDAO")
public class StgGtCalRecordDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public List<StgGtCalRecord> getStgCalRecord(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgGtCalRecord> criteria = builder.createQuery(StgGtCalRecord.class);
        Root<StgGtCalRecord> root = criteria.from(StgGtCalRecord.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("rStatus"), "A"));

        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])));
        
        List<StgGtCalRecord> stgGtCalRecordList = session.createQuery(criteria).getResultList();
        return stgGtCalRecordList;
    }

    @Transactional
    public List<StgGtCalResult> getCalResultChildrenData(List<Long> ncRecordIds, boolean shouldShowAllRecords) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgGtCalResult> criteria = builder.createQuery(StgGtCalResult.class);
        Root<StgGtCalResult> root = criteria.from(StgGtCalResult.class);

        List<Predicate> predicates = new ArrayList<>();
        if(!shouldShowAllRecords) {
            predicates.add(builder.in(root.get("stgGtCalRecordId")).value(ncRecordIds));
        }

        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])));

        List<StgGtCalResult> stgGtCalResultList = session.createQuery(criteria).getResultList();
        return stgGtCalResultList;
    }

    @Transactional
    public List<StgGtCalStdUsed> getCalStdUsedChildrenData(List<Long> ncRecordIds, boolean shouldShowAllRecords) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgGtCalStdUsed> criteria = builder.createQuery(StgGtCalStdUsed.class);
        Root<StgGtCalStdUsed> root = criteria.from(StgGtCalStdUsed.class);

        List<Predicate> predicates = new ArrayList<>();
        if(!shouldShowAllRecords) {
            predicates.add(builder.in(root.get("stgGtCalRecordId")).value(ncRecordIds));
        }
        
        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])));

        List<StgGtCalStdUsed> stgGtCalResultList = session.createQuery(criteria).getResultList();
        return stgGtCalResultList;
    }
}
