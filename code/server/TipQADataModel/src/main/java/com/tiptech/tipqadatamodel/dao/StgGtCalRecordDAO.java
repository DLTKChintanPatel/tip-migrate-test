// LINT_TAG 57F46779B52A26B64FDC1DD65CB4BA501CC47D71E18F6A282F18245F06E5317C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgGtCalRecord;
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
}
