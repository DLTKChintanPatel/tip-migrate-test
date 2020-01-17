// LINT_TAG 2588D39A9990AF23844F0172CE1326A764D22FE3146A17E53B8A033CB11CA7A2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDllCodes;
import com.tiptech.tipqadatamodel.dto.GDllCodeTypesDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDocTypeResponseDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mwi
 */
@Repository(value = "GDllCodesDAO")
@Transactional
public class GDllCodesDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<Object> getGDllCodeList (List<String> businessUnitList, long codeTypeSn){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDllCodes.class);
        cr.setProjection(Projections.projectionList().add(Projections.property("codeId"), "codeId"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("codetypeSn", codeTypeSn));
        cr.addOrder(Order.asc("codeId"));
        List<Object> GDllCodeList = cr.list();   
        return GDllCodeList;
    }
    
    public List<SupplierRecoveryDocTypeResponseDTO> getGDllCodeListWithDesc (List<String> businessUnitList, long codeTypeSn){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDllCodes.class);
        cr.setProjection(Projections.projectionList()
                .add(Projections.property("codeId"), "codeId")
                .add(Projections.property("codeDesc"), "codeDesc")
                .add(Projections.property("isDefault"), "isDefault"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("codetypeSn", codeTypeSn));
        cr.addOrder(Order.asc("codeId"));
        List<SupplierRecoveryDocTypeResponseDTO> GDllCodeList = new ArrayList<>();
        List<Object[]> queryResultList = cr.list();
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
        sql.append("SELECT GDFR.DLL_FORM_SN, GDCT.* \n"
                + "FROM G_DLL_FORMCODE_REL GDFR, G_DLL_CODETYPES GDCT \n"
                + "WHERE GDFR.CODETYPE_SN = GDCT.CODETYPE_SN \n"
                + "AND GDFR.BUSINESS_UNIT = GDCT.BUSINESS_UNIT \n"
                + "AND GDFR.BUSINESS_UNIT = :BU \n"
                + "ORDER BY GDCT.CODE_NAME");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
}
