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

        sql.append("SELECT CASN,");
        sql.append(" CA_LETTER,");
        sql.append(" CAUSE_CODE,");
        sql.append(" CAUSE_MTSN,");
        sql.append(" CORRECT_CODE,");
        sql.append(" CORRECT_MTSN,");
        sql.append(" REVISED_BY,");
        sql.append(" REVISED_DATE,");
        sql.append(" POPUP_COMPLETE,");
        sql.append(" PREVENT_MTSN,");
        sql.append(" ATTACH_GRP_CAUSE,");
        sql.append(" ATTACH_GRP_CA,");
        sql.append(" ATTACH_GRP_PA,");
        sql.append(" BUSINESS_UNIT,");
        sql.append(" REVISION,");
        sql.append(" IS_CAUSE_TEXT_REVISED,");
        sql.append(" IS_CA_TEXT_REVISED,");
        sql.append(" IS_PREVENT_TEXT_REVISED,");
        sql.append(" CA_LETTER_ORD,");
        sql.append(" IS_POPUP_REVISED,");
        sql.append(" IS_CAUSE_ATTACHMENT_REVISED,");
        sql.append(" IS_CA_ATTACHMENT_REVISED,");
        sql.append(" IS_PA_ATTACHMENT_REVISED,");
        sql.append(" RCA_DEFINED,");
        sql.append(" RCA_PERFORMED_BY,");
        sql.append(" DATE_RCA_DEFINED,");
        sql.append(" PCA_DEFINED,");
        sql.append(" PCA_PERFORMED_BY,");
        sql.append(" DATE_PCA_DEFINED,");
        sql.append(" DETAIL_TASK_PLAN_REQ,");
        sql.append(" PREVENTIVE_ACTION,");
        sql.append(" CORRECTIVE_ACTION,");
        sql.append(" ACTION_DUE_DATE,");
        sql.append(" IS_LETTER_DELETED,");
        sql.append(" FIRST_PASS_YIELD,");
        sql.append(" FIRST_PASS_APPROVAL_DATE,");
        sql.append(" COST_OF_QUALITY,");
        sql.append(" HUMAN_FACTOR_CATEGORY,");
        sql.append(" HUMAN_FACTOR_CONTRIBUTION,");
        sql.append(" CALINE_CA_CO_PK,");
        sql.append(" SUBTIER_SUPPLIER, \n");
        sql.append(" CONTAIN_IMPLEMENTED, \n");
        sql.append(" CONTAIN_PERFORMED_BY, \n");
        sql.append(" DATE_CONTAIN_COMPLETE, \n");
        sql.append(" DATE_CONTAINMENT_DUE, \n");
        sql.append(" CONTAIN_MTSN, \n");
        sql.append(" CONTAIN_ATTACHMENT_GRP \n");
        sql.append("FROM CALINE_CA_CO \n");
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
