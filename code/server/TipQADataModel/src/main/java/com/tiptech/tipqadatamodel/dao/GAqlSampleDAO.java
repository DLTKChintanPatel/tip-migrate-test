// LINT_TAG 67601DDA2EF61B491D6BE054C6E88F74CB551BF3D7DFD0D07D06283F46B95F98
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GAqlSampleExt;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.NonUniqueResultException;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GAqlSampleDAO")
@Transactional
public class GAqlSampleDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GAqlSample> getAqlSampleList(Session session, String busUnit, String planCode, Long aql, Long rejectQty, String sampleCode, String samplePlanType, Long sampleSize, String rStatus, String tipDefault) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAqlSample> criteria = builder.createQuery(GAqlSample.class);
        Root<GAqlSample> root = criteria.from(GAqlSample.class);

        final List<Predicate> predicates = new ArrayList<>(9);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        if (StringUtils.isNotBlank(planCode)) {
            if (planCode.contains("%") || planCode.contains("_")) {
                predicates.add(builder.like(root.get("planCode"), planCode));
            } else {
                predicates.add(builder.equal(root.get("planCode"), planCode));
            }
        }
        if (aql != null) {
            predicates.add(builder.equal(root.get("aql"), aql));
        }
        if (rejectQty != null) {
            predicates.add(builder.equal(root.get("rejectQty"), rejectQty));
        }
        if (StringUtils.isNotBlank(sampleCode)) {
            predicates.add(builder.equal(root.get("sampleCode"), sampleCode));
        }
        if (StringUtils.isNotBlank(samplePlanType)) {
            predicates.add(builder.equal(root.get("samplePlanType"), samplePlanType));
        }
        if (sampleSize != null) {
            predicates.add(builder.equal(root.get("sampleSize"), sampleSize));
        }
        if (StringUtils.isNotBlank(rStatus)) {
            predicates.add(builder.equal(root.get("rStatus"), rStatus));
        }
        if (StringUtils.isNotBlank(tipDefault)) {
            predicates.add(builder.equal(root.get("tipDefault"), tipDefault));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        criteria.select(root).orderBy(
            builder.asc(root.get("planCode")),
            builder.asc(root.get("aql"))
        );
        
        List<GAqlSample> rlist = session.createQuery(criteria).getResultList();
        
        return rlist;        
    }

    public List<GAqlSample> getAQLListByPlanCode(List<String> businessUnitList, String planCode) {
        if ("%".equals(planCode)) {
            return new ArrayList<>();
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GAqlSample.class);
        if(!isNullorEmpty(planCode)) {
            ca.add(Restrictions.like("planCode", planCode + "%"));
        }
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("rStatus", "A"));
        ca.add(Restrictions.isNotNull("aql"));
//        ca.setProjection(Projections.distinct(Projections.property("aql")));
        ca.addOrder(Order.asc("aql"));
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

    public GAqlSample getGAqlSampleWithBUList(List<String> busUnitList, BigDecimal aql, String planCode, String sampleCode, String planType) {
        Session session = sessionFactory.getCurrentSession();

        return getGAqlSampleWithBUList(session, busUnitList, aql, planCode, sampleCode, planType);
    }

    public GAqlSample getGAqlSampleWithBUList(Session session, List<String> busUnitList, BigDecimal aql, String planCode, String sampleCode, String planType) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", busUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "planCode", planCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "sampleCode", sampleCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        if(StringUtils.isNotEmpty(planType)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "samplePlanType", planType));
        }
        if(aql != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "aql", aql));
        }
        List<GAqlSample> list = queryList(GAqlSample.class, conditions);
        return list.size() > 0 ? list.get(0) : null;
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

    public List<GAqlSampleExt> getGAqlSampleExtListByPkList(List<Long> aqlSamplePkList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GAqlSampleExt.class);
        ca.add(Restrictions.in("gAqlSamplePk", aqlSamplePkList));
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        return ca.list();
    }

    public List<GAqlSample> getGAqlSampleListByPlanCodes(List<String> planCodes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "planCode", planCodes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GAqlSample.class, conditions);
    }

    public void deleteGAqlSamplByPlanCode(String planCode, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" DELETE FROM G_AQL_SAMPLE \n");
        sql.append(" WHERE \n");
        sql.append(" 	PLAN_CODE = :planCode \n");
        sql.append(" 	AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("planCode", planCode);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }
}
