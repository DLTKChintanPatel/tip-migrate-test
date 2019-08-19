// LINT_TAG B7DCFA509DF3BF315602007D2BC693E3F216539CEB9542D79149A81A7616E2F5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDllForms;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "GDllFormsDAO")
@Transactional
public class GDllFormsDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(GDllFormsDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GDllForms getGDllFromsRecord(long dllFormSn, String aBusinessUnit, String module) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDllForms> criteria = builder.createQuery(GDllForms.class);
        Root<GDllForms> root = criteria.from(GDllForms.class);
        final List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.equal(root.get("businessUnit"), aBusinessUnit));
        predicates.add(builder.equal(root.get("dllFormSn"), dllFormSn));
        predicates.add(builder.equal(root.get("module"), module));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GDllForms response = session.createQuery(criteria).uniqueResult();
        return response;
    }
}
