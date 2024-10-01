// LINT_TAG 9C33C459D4C5822A5E1B6C2149BB66D34191D61C3B8A199454F3EB7679F3ED47
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDllCodes;
import com.tiptech.tipqadatamodel.dto.GDllCodeTypesDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDocTypeResponseDTO;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.Tuple;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author mwi
 */
@Repository(value = "GDllCodesDAO")
@Transactional
public class GDllCodesDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<Object> getGDllCodeList (List<String> businessUnitList, long codeTypeSn){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Object> criteria = builder.createQuery(Object.class);
        Root<GDllCodes> root = criteria.from(GDllCodes.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        predicates.add(builder.equal(root.get("codetypeSn"), codeTypeSn));

        criteria.select(root.get("codeId").alias("codeId"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("codeId")));
        List<Object> gDllCodeList = session.createQuery(criteria).getResultList();
        return gDllCodeList;
    }

    public List<SupplierRecoveryDocTypeResponseDTO> getGDllCodeListWithDesc (List<String> businessUnitList, long codeTypeSn) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Object[]> criteria = builder.createQuery(Object[].class);
        Root<GDllCodes> root = criteria.from(GDllCodes.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        predicates.add(builder.equal(root.get("codetypeSn"), codeTypeSn));

        criteria.multiselect(root.get("codeId").alias("codeId"),
                        root.get("codeDesc").alias("codeDesc"),
                        root.get("isDefault").alias("isDefault"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("codeId")));
        List<SupplierRecoveryDocTypeResponseDTO> GDllCodeList = new ArrayList<>();
        List<Object[]> queryResultList = session.createQuery(criteria).getResultList();
        for (Object[] item : queryResultList) {
            SupplierRecoveryDocTypeResponseDTO  record = new SupplierRecoveryDocTypeResponseDTO();
            record.setCodeId((String) item[0]);
            record.setCodeDesc((String) item[1]);
            record.setIsDefault((String) item[2]);
            GDllCodeList.add(record);
        }
        return GDllCodeList;
    }
    
    public List<GDllCodes> getFullGDllCodeList (String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDllCodes> criteria = builder.createQuery(GDllCodes.class);
        Root<GDllCodes> root = criteria.from(GDllCodes.class);
        final List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GDllCodes> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    public List<GDllCodes> getChildGDllCodeList (long parentPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDllCodes> criteria = builder.createQuery(GDllCodes.class);
        Root<GDllCodes> root = criteria.from(GDllCodes.class);
        final List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("parentPk"), parentPk));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GDllCodes> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    public GDllCodes getParentGDllCodeRecord (long gDllCodesPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDllCodes> criteria = builder.createQuery(GDllCodes.class);
        Root<GDllCodes> root = criteria.from(GDllCodes.class);
        final List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("GDllCodesPk"), gDllCodesPk));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GDllCodes response = session.createQuery(criteria).uniqueResult();
        
        return response;                
    }
    
    public List<GDllCodes> checkForDuplicateGDllCodes (long gDllCodesPk, long parentPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDllCodes> criteria = builder.createQuery(GDllCodes.class);
        Root<GDllCodes> root = criteria.from(GDllCodes.class);
        final List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("GDllCodesPk"), gDllCodesPk));
        predicates.add(builder.equal(root.get("parentPk"), gDllCodesPk));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GDllCodes> response = session.createQuery(criteria).getResultList();
        return response;                
    }
    
    public List<GDllCodeTypesDTO> getGDllCodeTypes(String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT GDFR.DLL_FORM_SN, \n");
        sql.append("       GDCT.CODETYPE_SN, \n");
        sql.append("       GDCT.CODE_NAME, \n");
        sql.append("       GDCT.CODE_LENGTH, \n");
        sql.append("       GDCT.DESC_LENGTH, \n");
        sql.append("       GDCT.BUSINESS_UNIT, \n");
        sql.append("       GDCT.G_DLL_CODETYPES_PK \n");
        sql.append("FROM G_DLL_FORMCODE_REL GDFR, G_DLL_CODETYPES GDCT \n");
        sql.append("WHERE GDFR.CODETYPE_SN = GDCT.CODETYPE_SN \n");
        sql.append("AND GDFR.BUSINESS_UNIT = GDCT.BUSINESS_UNIT \n");
        sql.append("AND GDFR.BUSINESS_UNIT = :BU \n");
        sql.append("ORDER BY GDCT.CODE_NAME");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<GDllCodeTypesDTO> result = new ArrayList<>();
        query.setParameter("BU", businessUnit);
        List<Object[]> resultList = query.list();
        for (Object[] item : resultList) {
            GDllCodeTypesDTO record = new GDllCodeTypesDTO();
            record.setDllFormSn(((BigDecimal)item[0]).longValue());
            record.setCodeTypeSn(((BigDecimal)item[1]).longValue());
            record.setCodeName((String) item[2]);
            record.setCodeLength(((BigDecimal)item[3]).longValue());
            record.setDescLength(((BigDecimal)item[4]).longValue());
            record.setBusinessUnit((String) item[5]);
            record.setgDllCodeTypesPk(((BigDecimal)item[6]).longValue());
            result.add(record);
        }
        return result;   
    }
    
    public Boolean saveGDllCodesData(GDllCodes gDllCodeRecord) throws Exception{
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gDllCodeRecord);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public List<GDllCodes> getDefaultGDllCodesByCodeTypeSn(List codeTypeSnList, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "codetypeSn", codeTypeSnList));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "isDefault","T"));
        List<GDllCodes> snPwadminList = queryList(GDllCodes.class, conditions, session);
        return snPwadminList;
    }

    public GDllCodes getGDllCodesByCodeId (String businessUnit, long codeTypeSn, String codeId) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDllCodes> criteria = builder.createQuery(GDllCodes.class);
        Root<GDllCodes> root = criteria.from(GDllCodes.class);

        final List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("codetypeSn"), codeTypeSn));
        predicates.add(builder.equal(root.get("codeId"), codeId));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GDllCodes response = session.createQuery(criteria).getSingleResult();

        return response;
    }
}
