// LINT_TAG B30245F51BBCC73BCF0DD9B16C9A7F5D06FC31F2AABE95811C00B48DC9B7A90E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import java.util.List;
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
public class GSampleLettersDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GSampleLetters> getGSampleLettersList(String busUnit, String inspectLevel) {
        Session session = sessionFactory.getCurrentSession();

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
}
