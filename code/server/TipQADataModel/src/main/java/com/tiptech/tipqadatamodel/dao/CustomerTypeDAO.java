// LINT_TAG D4F1688EDD12436C71488EE0D55C5B7ACE212D878E0CD1FF577B4F7911BA51A0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "CustomerTypeDAO")
@Transactional
public class CustomerTypeDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<ChCustomerType> getAcitveDeactiveCustomerTypes(List<String> businessUnits, String rStatus) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(ChCustomerType.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rStatus));
        
        List<ChCustomerType> customerTypeList = cr.list();
        return customerTypeList;     
    }
    
    public ChCustomerType getCustomerType(String customerType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCustomerType> criteria = builder.createQuery(ChCustomerType.class);
        Root<ChCustomerType> root = criteria.from(ChCustomerType.class);
        criteria.select(root).where(
            builder.equal(root.get("customerType"), customerType),
            builder.in(root.get("businessUnit")).value(businessUnitList)
        );
        ChCustomerType chCustomerType = session.createQuery(criteria).uniqueResult();
        return chCustomerType;
    }
    
    public List<ChCustomerType> getCustomerTypeList(String customerType, String customerTypeDesc, String rStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCustomerType> criteria = builder.createQuery(ChCustomerType.class);
        Root<ChCustomerType> root = criteria.from(ChCustomerType.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        if(!StringHelper.isNullorEmpty(customerType)){
            if(customerType.contains("%") || customerType.contains("_")){
                predicates.add(builder.like(root.get("customerType"), customerType));
            }else{
                predicates.add(builder.equal(root.get("customerType"), customerType));
            }
        }
        
        if(!StringHelper.isNullorEmpty(customerTypeDesc)){
            if(customerTypeDesc.contains("%") || customerTypeDesc.contains("_")){
                predicates.add(builder.like(root.get("customerTypeDesc"), customerTypeDesc));
            }else{
                predicates.add(builder.equal(root.get("customerTypeDesc"), customerTypeDesc));
            }
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChCustomerType> chCustomerTypeList = session.createQuery(criteria).getResultList();
        return chCustomerTypeList;
    }
}
