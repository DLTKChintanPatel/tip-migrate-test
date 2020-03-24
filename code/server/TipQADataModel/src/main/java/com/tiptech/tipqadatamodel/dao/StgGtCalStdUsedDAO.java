// LINT_TAG 9B58DE43470E0BC850126AFD35D63C86B4183F4E2847B9A915208E6502DD824C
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

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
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
        criteria.orderBy(builder.asc(root.get("stgGtCalStdUsedPk")));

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
