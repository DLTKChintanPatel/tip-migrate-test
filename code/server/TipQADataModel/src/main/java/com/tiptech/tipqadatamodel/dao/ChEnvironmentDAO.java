// LINT_TAG 7C7303A7ED6A116A8C9FF8BE74771C741691F5E58CF3444FCC7A7D630D9170CB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChEnvironment;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ChEnvironmentDAO")
@Transactional
public class ChEnvironmentDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public ChEnvironment getChEnvironment(String sourceCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEnvironment> criteria = builder.createQuery(ChEnvironment.class);
        Root<ChEnvironment> root = criteria.from(ChEnvironment.class);
        criteria.select(root).where(
            builder.equal(root.get("environment"), sourceCode),
            builder.in(root.get("businessUnit")).value(businessUnits)
        );
        ChEnvironment chEnvironment = session.createQuery(criteria).uniqueResult();
        return chEnvironment;
    } 
    
    public List<ChEnvironment> getChEnvironment(List<String> businessUnits, String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEnvironment> criteria = builder.createQuery(ChEnvironment.class);
        Root<ChEnvironment> root = criteria.from(ChEnvironment.class);
        criteria.select(root).where(
            builder.in(root.get("businessUnit")).value(businessUnits),
            builder.equal(root.get("RStatus"), RStatus)
        );
        List<ChEnvironment> chEnvironment = session.createQuery(criteria).getResultList();
        return chEnvironment;
    } 

}
