// LINT_TAG 637EE71E9C8B453E349A56A62F0E604C02699C2651FF56FCA8C21B92941A856A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "SupplierTypeDAO")
@Transactional
public class SupplierTypeDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;


    public List<SrVendorType> getSupplierTypes(List<String> businessUnitList, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(rStatus != null && "A".equals(rStatus))
        {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        return queryList(SrVendorType.class, conditions, session);
    }

    public List<SrVendorType> getSupplierTypes(List<String> businessUnitList, String rStatus, String code, String desc) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(rStatus) && "I".equals(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "I"));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        if(!StringHelper.isNullorEmpty(code)){
            if(code.contains("%") || code.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "vendorType", code));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "vendorType", code));
            }
        }
        if(!StringHelper.isNullorEmpty(desc)){
            if(desc.contains("%") || desc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "vendorTypeDesc", desc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "vendorTypeDesc", desc));
            }
        }
        return queryList(SrVendorType.class, conditions, session);
    }

    public SrVendorType getSupplierType(String vendorType, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "vendorType", vendorType));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        SrVendorType capabilityCode = querySingle(session, SrVendorType.class, conditions);
        return capabilityCode;
    }
    
    public Boolean createOrUpdateSupplierType(SrVendorType srVendorType) throws SQLException{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        srVendorType.setDateRevised(dateUtils.getCurrentUTCDate());
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(srVendorType); 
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

    public List<String> getSupplierTypes(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> query = builder.createQuery(String.class);
        Root<SrVendorType> root = query.from(SrVendorType.class);

        CriteriaBuilder.In<String> inClause = builder.in(root.get("businessUnit"));
        for (String bu : businessUnits) {
            inClause.value(bu);
        }
        query.select(root.get("vendorType")).where(inClause);
        return session.createQuery(query).getResultList();



    }
}
