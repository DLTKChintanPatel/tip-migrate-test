// LINT_TAG A87C30BB69F9677C4188025FB3940E703C06E5944652E928F068EBF7625B01F4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 * @author Anand
 */

@Repository(value = "CalineCaCoDAO")
@Transactional
public class CalineCaCoDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<CalineCaCo> getCalineCaCoForCa(String businessUnit, Long casn) {
        Session session = sessionFactory.getCurrentSession();
        return getCalineCaCoForCa(session, businessUnit, casn);
    }

    public List<CalineCaCo> getCalineCaCoForCa(Session session, String businessUnit, Long casn) {
        //Criteria ca = session.createCriteria(CalineCaCo.class);
        List<QueryCondition> conditions = new ArrayList<>();
//        ca.add(Restrictions.eq("businessUnit", businessUnit));
//        ca.add(Restrictions.eq("casn", casn));
//        List<CalineCaCo> CalineCaCo = ca.list();
//        return CalineCaCo;
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit ));
        conditions.add(new QueryCondition(ConditionType.EQ, "casn", casn));

        return queryList(CalineCaCo.class, conditions);
    }
}
