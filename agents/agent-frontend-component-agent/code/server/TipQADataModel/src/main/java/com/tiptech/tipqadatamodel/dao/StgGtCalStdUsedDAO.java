// LINT_TAG 43C347099F7FBF5507672839A1C795235B782F48954B928E828E28ABDD51CB5E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgGtCalStdUsed;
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


@Repository(value = "StgGtCalStdUsedDAO")
public class StgGtCalStdUsedDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public List<StgGtCalStdUsed> getStgCalStdUsedByCalRecord(String businessUnit, Long calRecordId) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgGtCalStdUsed> criteria = builder.createQuery(StgGtCalStdUsed.class);
        Root<StgGtCalStdUsed> root = criteria.from(StgGtCalStdUsed.class);
        criteria.orderBy(builder.asc(root.get("stgGtCalStdUsedId")));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("stgGtCalRecordId"), calRecordId));

        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])));

        List<StgGtCalStdUsed> StgGtCalStdUsedList = session.createQuery(criteria).getResultList();
        return StgGtCalStdUsedList;
    }
}
