// LINT_TAG 48E9D662C14FF19D945057CA686E3B235D2ECF0AF15C69EB03D24D9D4DA086CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CalineCls;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "CalineClsDAO")
public class CalineClsDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public List<CalineCls> getCaClosureForCa(String businessUnit, Long casn) {
        Session session = sessionFactory.getCurrentSession();
        return getCaClosureForCa(session, businessUnit, casn);
    }

    public List<CalineCls> getCaClosureForCa(Session session, String businessUnit, Long casn) {
        Criteria ca = session.createCriteria(CalineCls.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("casn", casn));
        List<CalineCls> CaClosure = ca.list();
        return CaClosure;
    }

}
