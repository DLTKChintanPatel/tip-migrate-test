// LINT_TAG A87C30BB69F9677C4188025FB3940E703C06E5944652E928F068EBF7625B01F4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqAging;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit ));
        conditions.add(new QueryCondition(ConditionType.EQ, "casn", casn));
        return queryList(CalineCaCo.class, conditions, session);
    }

    /**
     * Returns CALINE_CA_CO for report generation in response to ticket #1871192
     * Rows will be sorted ALPHABETICALLY and by LENGTH ascending
     */
    public List<CalineCaCo> getCalineCaCoForCaReport(String businessUnit, Long casn) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT * FROM CALINE_CA_CO \n");
        sql.append("WHERE BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND CASN = :casn \n");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("ORDER BY LEN(CA_LETTER) ASC, CA_LETTER ASC");
        } else {
            sql.append("ORDER BY LENGTH(CA_LETTER) ASC, CA_LETTER ASC");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("casn", casn);

        List<Object[]> objects = query.list();
        List<CalineCaCo> results = new ArrayList<>();
        // Map object to appropriate return type
        for(Object[] object : objects) {
            results.add(new CalineCaCo(object));
        }
        return results;
    }
}
