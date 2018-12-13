// LINT_TAG 7CFA9882AC16F21323DC7B1B4C1424E5BD000EFDCA28C3D5E9E223F0F79CE02D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAqlSample;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.NonUniqueResultException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GAqlSampleDAO")
public class GAqlSampleDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public List<GAqlSample> getAQLListByPlanCode(List<String> businessUnitList, String planCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GAqlSample.class);
        if(!isNullorEmpty(planCode)) {
            ca.add(Restrictions.like("planCode", planCode + "%"));
        }
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("RStatus", "A"));
        ca.add(Restrictions.isNotNull("aql"));
        ca.setProjection(Projections.distinct(Projections.property("aql")));
        List<GAqlSample> repsonse = ca.list();
        return repsonse;
    }
    
    @Transactional
    public GAqlSample getGAqlSample(String busUnit, BigDecimal aql, String planCode, String sampleCode, String planType) {
        Session session = sessionFactory.getCurrentSession();

        return getGAqlSample(session, busUnit, aql, planCode, sampleCode, planType);
    }

    public GAqlSample getGAqlSample(Session session, String busUnit, BigDecimal aql, String planCode, String sampleCode, String planType) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAqlSample> criteria = builder.createQuery(GAqlSample.class);
        Root<GAqlSample> root = criteria.from(GAqlSample.class);

        final List<Predicate> predicates = new ArrayList<>(6);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("planCode"), planCode));
        predicates.add(builder.equal(root.get("sampleCode"), sampleCode));
        predicates.add(builder.equal(root.get("rStatus"), "A"));
        if(StringUtils.isNotEmpty(planType)) {
            predicates.add(builder.equal(root.get("planType"), planType));
        }
        if(aql != null) {
            predicates.add(builder.equal(root.get("aql"), aql));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GAqlSample> list = session.createQuery(criteria).getResultList();   

        if(list.isEmpty()) {
            return null;
        }
        if(list.size() > 1) {
            throw new NonUniqueResultException(list.size());
        }
    
        return list.get(0);
    }
}
