// LINT_TAG DB48EA3ECA442350CEB99044854806CA806A04885104D3BA64EB84A55C433175
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GAqlSampleExt;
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
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GAqlSampleDAO")
@Transactional
public class GAqlSampleDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

    public List<GAqlSample> getAQLListByPlanCode(List<String> businessUnitList, String planCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GAqlSample.class);
        if(!isNullorEmpty(planCode)) {
            ca.add(Restrictions.like("planCode", planCode + "%"));
        }
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("rStatus", "A"));
        ca.add(Restrictions.isNotNull("aql"));
//        ca.setProjection(Projections.distinct(Projections.property("aql")));
        List<GAqlSample> repsonse = ca.list();
        return repsonse;
    }
    
    public List<GAqlSample> getAQLListByPlanCodeWithAQL(List<String> businessUnitList, String planCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GAqlSample.class);
        ca.add(Restrictions.eq("planCode", planCode));
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("rStatus", "A"));
//        ca.add(Restrictions.isNotNull("aql"));
//        ca.setProjection(Projections.distinct(Projections.property("aql")));
        List<GAqlSample> repsonse = ca.list();
        return repsonse;
    }
    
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
            predicates.add(builder.equal(root.get("samplePlanType"), planType));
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
    
    public GAqlSampleExt getAqlExt(String businessUnitList, long gAqlSamplePk) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GAqlSampleExt.class);
        ca.add(Restrictions.eq("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("gAqlSamplePk", gAqlSamplePk));
        GAqlSampleExt repsonse = (GAqlSampleExt) ca.uniqueResult();
        return repsonse;
    }
    
       
    public GAqlSample getAqlSample(List<String> businessUnitList, BigDecimal aql, String sampleCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GAqlSample.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("aql", aql));
        ca.add(Restrictions.eq("sampleCode", sampleCode));
        ca.add(Restrictions.eq("rStatus", "A"));
        List<GAqlSample> list = ca.list();
        if(list.size() == 0) {
            return null;
        } else {
            return list.get(0);
        }
    }
}
