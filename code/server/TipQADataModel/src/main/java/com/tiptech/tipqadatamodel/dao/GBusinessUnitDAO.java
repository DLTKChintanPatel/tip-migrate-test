// LINT_TAG 24F3602BDF828A2D07E6640D4D9369AF05D92442B78DC66862CBC3F16A74C257
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.beans.factory.annotation.Autowired;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;


/**
 *
 * @author jmc
 */
@Repository(value = "GBusinessUnitDAO")
@Transactional
public class GBusinessUnitDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GBusinessUnit getBusinessUnitObjectFromBUString(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GBusinessUnit> criteria = builder.createQuery(GBusinessUnit.class);
        Root<GBusinessUnit> root = criteria.from(GBusinessUnit.class);

        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<GBusinessUnit> subRoot = subquery.from(GBusinessUnit.class);
        subquery.select(builder.max(subRoot.get("businessUnitRev"))).where(builder.equal(subRoot.get("businessUnit"), businessUnit));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("businessUnitRev"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GBusinessUnit> gBusinessUnitList = session.createQuery(criteria).getResultList();

        if ( gBusinessUnitList.isEmpty()){
            GBusinessUnit gBusinessUnit = new GBusinessUnit();
            gBusinessUnit.setBusinessUnit(businessUnit);
            return gBusinessUnit;
        } else {
            return gBusinessUnitList.get(0);
        }
    }    
}
