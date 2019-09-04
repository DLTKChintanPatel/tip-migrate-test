// LINT_TAG C271A283E1DDC73271D1B94FBE3C1721A19EC97B63639B12C6C2FF45DD061AF9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDllForms;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "GDllFormsDAO")
@Transactional
public class GDllFormsDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(GDllFormsDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GDllForms getGDllFromsRecord(long dllFormSn, String aBusinessUnit, String module) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDllForms> criteria = builder.createQuery(GDllForms.class);
        Root<GDllForms> root = criteria.from(GDllForms.class);
        final List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.equal(root.get("businessUnit"), aBusinessUnit));
        predicates.add(builder.equal(root.get("dllFormSn"), dllFormSn));
        predicates.add(builder.equal(root.get("module"), module));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GDllForms response = session.createQuery(criteria).uniqueResult();
        return response;
    }
    
    public List<GDllForms> getGDllForms(String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT * \n"
                + "FROM G_DLL_FORMS \n"
                + "WHERE DLL_FORM_SN IN (SELECT DLL_FORM_SN FROM G_DLL_FORMCODE_REL WHERE G_DLL_FORMS.BUSINESS_UNIT=G_DLL_FORMCODE_REL.BUSINESS_UNIT) \n"
                + "AND BUSINESS_UNIT=:BU \n"
                + "ORDER BY FORM_DESC");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        List<GDllForms> result = new ArrayList<>();
        query.setParameter("BU", businessUnit);
        List<Object[]> resultList = query.list();
        for (Object[] item : resultList) {
            GDllForms record = new GDllForms();
            record.setDllFormSn(((BigDecimal)item[0]).longValue());
            record.setDllType((String) item[1]);
            record.setDllName((String) item[2]);
            record.setModule((String) item[3]);
            record.setFormType((String) item[4]);
            record.setFormId(((BigDecimal)item[5]).longValue());
            record.setFormDesc((String) item[6]);
            record.setRStatus((String) item[7]);
            record.setWhoModified((String) item[8]);
            record.setDateModified((item[9] != null) ? (Date) item[9] : null);
            record.setAppliesToIdn((String) item[10]);
            record.setAppliesToDis((String) item[11]);
            record.setAppliesToWca((String) item[12]);
            record.setAppliesToWpd((String) item[13]);
            record.setAppliesToWd((String) item[14]);
            record.setAppliesToWcl((String) item[15]);
            record.setAppliesToPur((String) item[16]);
            record.setAppliesToFlw((String) item[17]);
            record.setBusinessUnit((String) item[18]);
            record.setAppliesToEval((String) item[19]);
            record.setAppliesToComp((String) item[20]);
            record.setGDllFormsPk(((BigDecimal)item[21]).longValue());
            record.setAllowNestedCodes((String) item[22]);
            result.add(record);
        }
        return result;   
    }
}
