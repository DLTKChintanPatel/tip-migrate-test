// LINT_TAG 9EBFFCA9C97BC7FDDFCDEA7B2F7D2B507D6C14EE6791D1EC85485261ACD83DA5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgGageMaster;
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


@Repository(value = "StgGageMasterDAO")
public class StgGageMasterDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public List<StgGageMaster> getStgGageMaster(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgGageMaster> criteria = builder.createQuery(StgGageMaster.class);
        Root<StgGageMaster> root = criteria.from(StgGageMaster.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("rStatus"), "A"));

        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])));
        
        List<StgGageMaster> StgGageMasterList = session.createQuery(criteria).getResultList();
        return StgGageMasterList;
    }
}
