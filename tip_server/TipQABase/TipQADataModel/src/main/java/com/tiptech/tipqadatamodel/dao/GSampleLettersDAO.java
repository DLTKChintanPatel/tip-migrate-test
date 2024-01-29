// LINT_TAG 3453AAEEB324023C108C4ADD88F0A3453D6F59FA934FFCCA4085687CE2870F02
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import java.util.List;
import javax.persistence.NoResultException;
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
 * @author Paul
 */
@Repository(value = "GSampleLettersDAO")
@Transactional
public class GSampleLettersDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GSampleLetters> getGSampleLettersList(String busUnit, String inspectLevel) {
        Session session = sessionFactory.getCurrentSession();

        return getGSampleLettersList(session, busUnit, inspectLevel);
    }

    public List<GSampleLetters> getGSampleLettersList(Session session, String busUnit, String inspectLevel) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSampleLetters> criteria = builder.createQuery(GSampleLetters.class);
        Root<GSampleLetters> root = criteria.from(GSampleLetters.class);

        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("inspectionLevel"), inspectLevel),
                builder.equal(root.get("RStatus"), "A")
        );
        criteria.orderBy(builder.asc(root.get("lotSize")));

        List<GSampleLetters> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    public GSampleLetters getGSampleLetters(List<String> busUnit, String inspectLevel, String codeLetter) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSampleLetters> criteria = builder.createQuery(GSampleLetters.class);
        Root<GSampleLetters> root = criteria.from(GSampleLetters.class);

        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("inspectionLevel"), inspectLevel),
                builder.equal(root.get("codeLetter"), codeLetter)
        );

        GSampleLetters response = null;
        List<GSampleLetters> list = session.createQuery(criteria).getResultList();
        if(!list.isEmpty()) {
            response = list.get(0);
        }
        return response;
    }
    
}
