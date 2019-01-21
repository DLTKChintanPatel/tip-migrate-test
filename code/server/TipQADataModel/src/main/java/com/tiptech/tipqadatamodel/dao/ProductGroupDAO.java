// LINT_TAG 3A609FBA1B08008CA913F21AD5C1D30DD9D00C81DE4E86293E7CE99A7AC7FC5B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductGroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductSubgroup;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "ProductGroupDAO")
@Transactional
public class ProductGroupDAO extends BaseDAO{
    
    public List<ChProductGroup> getProductGroupList(String productGroup, String description, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ChProductGroup.class);
        if(!StringHelper.isNullorEmpty(productGroup)){
            if(productGroup.contains("%") || productGroup.contains("_")){
                cr.add(Restrictions.like("productGroup", productGroup));
            }else{
                cr.add(Restrictions.eq("productGroup", productGroup));
            }
        }
        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                cr.add(Restrictions.like("productGroupDesc", description));
            }else{
                cr.add(Restrictions.eq("productGroupDesc", description));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<ChProductGroup> productGroupList = cr.list();
        return productGroupList;
    }
    
    public List<ChProductGroup> getProductGroupBasedOnChType(List<String> businessUnits, String chType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ChProductGroup.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(ChTypeToProductGroup.class);
        detachedCr.add(Restrictions.in("businessUnit", businessUnits));
        detachedCr.add(Restrictions.eq("chType", chType));
        detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("productGroup")));
        cr.add(Subqueries.propertyIn("productGroup", detachedCr));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("productGroup"));
        List<ChProductGroup> productGroupBasedOnChType = cr.list();   
        return productGroupBasedOnChType;
    }
    
    public List<ChProductSubgroup> getProductSubGroupBasedOnChType(List<String> businessUnits, String chType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ChProductSubgroup.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(ChTypeToProductSubgroup.class);
        detachedCr.add(Restrictions.in("businessUnit", businessUnits));
        detachedCr.add(Restrictions.eq("chType", chType));
        detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("productSubgroup")));
        cr.add(Subqueries.propertyIn("productSubgroup", detachedCr));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("productSubgroup"));
        List<ChProductSubgroup> productSubGroupBasedOnChType = cr.list();   
        return productSubGroupBasedOnChType;
    }
    
    public List<ChProductSubgroup> getProductSubGroupList(String productGroup, String description, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ChProductSubgroup.class);
        if(!StringHelper.isNullorEmpty(productGroup)){
            if(productGroup.contains("%") || productGroup.contains("_")){
                cr.add(Restrictions.like("productSubgroup", productGroup));
            }else{
                cr.add(Restrictions.eq("productSubgroup", productGroup));
            }
        }
        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                cr.add(Restrictions.like("productSubgroupDesc", description));
            }else{
                cr.add(Restrictions.eq("productSubgroupDesc", description));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<ChProductSubgroup> productSubGroupList = cr.list();
        return productSubGroupList;
    }
}
