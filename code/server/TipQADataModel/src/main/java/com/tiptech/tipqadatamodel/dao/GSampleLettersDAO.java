// LINT_TAG CF0F4513BE723B5F966A88EC68FE0262626BC687A4688784E3E348889380D498
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import com.tiptech.tipqadatamodel.domain.GSampleLettersExt;
import java.util.List;
import javax.persistence.NoResultException;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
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
                builder.equal(root.get("rStatus"), "A")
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

        GSampleLetters response = (GSampleLetters) session.createQuery(criteria).getResultList();

        return response;
    }
    
    public GSampleLettersExt getGSampleLettersExt(String busUnit, long GSampleLettersPk) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSampleLettersExt> criteria = builder.createQuery(GSampleLettersExt.class);
        Root<GSampleLettersExt> root = criteria.from(GSampleLettersExt.class);

        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("GSampleLettersPk"), GSampleLettersPk)
        );
        GSampleLettersExt response = null;
        try{
            response = session.createQuery(criteria).getSingleResult();
        }
        catch (NoResultException nre){
            //returned no results  
        }
        

        return response;
    }
}
