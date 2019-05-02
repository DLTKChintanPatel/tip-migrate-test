// LINT_TAG C1336152933746392CBD354EB22CEA0E0BD897F3BA445E516B9F4036FC3D6C4D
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
    
    public GFracasIdentifier getFracasIdentifier(String fracas, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getFracasIdentifier(session, fracas, buList);
    }
    
    public GFracasIdentifier getFracasIdentifier(Session session, String fracas, List<String> buList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GFracasIdentifier> criteria = builder.createQuery(GFracasIdentifier.class);
        Root<GFracasIdentifier> root = criteria.from(GFracasIdentifier.class);
        criteria.select(root).where(
            builder.equal(root.get("fracasIdentifier"), fracas),
            builder.in(root.get("businessUnit")).value(buList)
        );
        List<GFracasIdentifier> fracasList = session.createQuery(criteria).getResultList();
        if(fracasList.isEmpty()) {
            return null;
        }
        return fracasList.get(0);
    }
    
    public GFracasIdentifier getFracasIdentifier(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GFracasIdentifier> criteria = builder.createQuery(GFracasIdentifier.class);
        Root<GFracasIdentifier> root = criteria.from(GFracasIdentifier.class);
        criteria.select(root).where(
            builder.equal(root.get("GFracasIdentifierPk"), pk)
        );
        List<GFracasIdentifier> fracasList = session.createQuery(criteria).getResultList();
        if(fracasList.isEmpty()) {
            return null;
        }
        return fracasList.get(0);
    }
    
}
