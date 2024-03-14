// LINT_TAG 5A5FFDB3A796083B07B7BD5D4E921C1C6975C1B3CB7D29535DD74F5FE1FEA31F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDllForms;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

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
        sql.append("SELECT G_DLL_FORMS.DLL_FORM_SN, \n");
        sql.append("       G_DLL_FORMS.DLL_TYPE, \n");
        sql.append("       G_DLL_FORMS.DLL_NAME, \n");
        sql.append("       G_DLL_FORMS.MODULE, \n");
        sql.append("       G_DLL_FORMS.FORM_TYPE, \n");
        sql.append("       G_DLL_FORMS.FORM_ID, \n");
        sql.append("       G_DLL_FORMS.FORM_DESC, \n");
        sql.append("       G_DLL_FORMS.R_STATUS, \n");
        sql.append("       G_DLL_FORMS.WHO_MODIFIED, \n");
        sql.append("       G_DLL_FORMS.DATE_MODIFIED, \n");
        sql.append("       G_DLL_FORMS.APPLIES_TO_IDN, \n");
        sql.append("       G_DLL_FORMS.APPLIES_TO_DIS, \n");
        sql.append("       G_DLL_FORMS.APPLIES_TO_WCA, \n");
        sql.append("       G_DLL_FORMS.APPLIES_TO_WPD, \n");
        sql.append("       G_DLL_FORMS.APPLIES_TO_WD, \n");
        sql.append("       G_DLL_FORMS.APPLIES_TO_WCL, \n");
        sql.append("       G_DLL_FORMS.APPLIES_TO_PUR, \n");
        sql.append("       G_DLL_FORMS.APPLIES_TO_FLW, \n");
        sql.append("       G_DLL_FORMS.BUSINESS_UNIT, \n");
        sql.append("       G_DLL_FORMS.APPLIES_TO_EVAL, \n");
        sql.append("       G_DLL_FORMS.APPLIES_TO_COMP, \n");
        sql.append("       G_DLL_FORMS.G_DLL_FORMS_PK, \n");
        sql.append("       G_DLL_FORMS.ALLOW_NESTED_CODES \n");
        sql.append("FROM G_DLL_FORMS \n");
        sql.append("WHERE DLL_FORM_SN IN (SELECT DLL_FORM_SN FROM G_DLL_FORMCODE_REL WHERE G_DLL_FORMS.BUSINESS_UNIT=G_DLL_FORMCODE_REL.BUSINESS_UNIT) \n");
        sql.append("AND BUSINESS_UNIT=:BU \n");
        sql.append("ORDER BY FORM_DESC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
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
