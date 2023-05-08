// LINT_TAG FE1C1C8E81E2C4D7A4A2A88036C2DE81A9120FF7D8104FD0E24348D8B1DDF999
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
import java.util.ArrayList;
/**
 *
 * @author Anand
 */
@Repository(value = "CalineClsDAO")
public class CalineClsDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public List<CalineCls> getCaClosureForCa(String businessUnit, Long casn) {
        Session session = sessionFactory.getCurrentSession();
        return getCaClosureForCa(session, businessUnit, casn);
    }

    public List<CalineCls> getCaClosureForCa(Session session, String businessUnit, Long casn) {
//        Criteria ca = session.createCriteria(CalineCls.class);
//        ca.add(Restrictions.eq("businessUnit", businessUnit));
//        ca.add(Restrictions.eq("casn", casn));
//        List<CalineCls> CaClosure = ca.list();
//        return CaClosure;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "casn", casn));
        return queryList(CalineCls.class, conditions);
    }

}
