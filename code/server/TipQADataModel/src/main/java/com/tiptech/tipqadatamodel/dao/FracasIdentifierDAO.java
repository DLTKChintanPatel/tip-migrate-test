// LINT_TAG 8B0C6D5010CBFCC9E323A7375F3E7092D9932DBE5A0F97F13CFB363F974CA86B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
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
@Repository(value = "FracasIdentifierDAO")
@Transactional
public class FracasIdentifierDAO {
    @Autowired
    private SessionFactory sessionFactory;
   
    public List<GFracasIdentifier> getAcitveOrDeactiveFracasIdentifier(List<String> businessUnits, String rStatus) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GFracasIdentifier.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rStatus));
        
        List<GFracasIdentifier> fracasIdentifierList = cr.list();
        return fracasIdentifierList;     
    }
    
    public GFracasIdentifier getFracasIdentifier(String fracas, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GFracasIdentifier> criteria = builder.createQuery(GFracasIdentifier.class);
        Root<GFracasIdentifier> root = criteria.from(GFracasIdentifier.class);
        criteria.select(root).where(
            builder.equal(root.get("fracasIdentifier"), fracas),
            builder.in(root.get("businessUnit")).value(businessUnits)
        );
        GFracasIdentifier fracasIdentifier = session.createQuery(criteria).uniqueResult();
        return fracasIdentifier;
    }    
}
