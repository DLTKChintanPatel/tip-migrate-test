// LINT_TAG D16CA75DC3DBD9CF4D42FD4AE012E9A155F23A40881C79D0CA479E4D2F8CCD90
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChSource;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ChSourceDAO")
@Transactional
public class ChSourceDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    public ChSource getChSource(String sourceCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        criteria.select(root).where(
            builder.equal(root.get("sourceCode"), sourceCode),
            builder.in(root.get("businessUnit")).value(businessUnits)
        );
        ChSource chSource = session.createQuery(criteria).uniqueResult();
        return chSource;
    } 
    
    public List<ChSource> getChSource(List<String> businessUnits, String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSource> criteria = builder.createQuery(ChSource.class);
        Root<ChSource> root = criteria.from(ChSource.class);
        criteria.select(root).where(
            builder.in(root.get("businessUnit")).value(businessUnits),
            builder.equal(root.get("RStatus"), RStatus)
        );
        List<ChSource> chSource = session.createQuery(criteria).getResultList();
        return chSource;
    } 
}
