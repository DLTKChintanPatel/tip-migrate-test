// LINT_TAG 13C608921DE2D485BC0F0E9C9464E77E6F03CFEE8635B246638C52B439E35ED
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
public class ProductGroupDAO extends BaseDAO{
    
    @Transactional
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
    
    @Transactional
    public List<ChProductGroup> getProductGroupList(String productGroup, String description, String RStatus, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        return getProductGroupList(session, productGroup, description, RStatus, businessUnits);
    }

    public List<ChProductGroup> getProductGroupList(Session session, String productGroup, String description, String RStatus, List<String> businessUnits){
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
        if(!StringHelper.isNullorEmpty(RStatus)) {
            cr.add(Restrictions.eq("RStatus", RStatus));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.addOrder(Order.asc("productGroup"));
        List<ChProductGroup> productGroupList = cr.list();
        return productGroupList;
    }
    
    @Transactional
    public List<ChProductSubgroup> getProductSubgroupList(String productSubgroup, String description, String RStatus, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        return getProductSubgroupList(session, productSubgroup, description, RStatus, businessUnits);
    }

    public List<ChProductSubgroup> getProductSubgroupList(Session session, String productSubgroup, String description, String RStatus, List<String> businessUnits){
        Criteria cr = session.createCriteria(ChProductSubgroup.class);
        if(!StringHelper.isNullorEmpty(productSubgroup)){
            if(productSubgroup.contains("%") || productSubgroup.contains("_")){
                cr.add(Restrictions.like("productSubgroup", productSubgroup));
            }else{
                cr.add(Restrictions.eq("productSubgroup", productSubgroup));
            }
        }
        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                cr.add(Restrictions.like("productSubgroupDesc", description));
            }else{
                cr.add(Restrictions.eq("productSubgroupDesc", description));
            }
        }
        if(!StringHelper.isNullorEmpty(RStatus)) {
            cr.add(Restrictions.eq("RStatus", RStatus));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<ChProductSubgroup> productSubgroupList = cr.list();
        return productSubgroupList;
    }
    
    public void saveUpdateProductGroup(Session session, ChProductGroup productGroupRecord) {
        session.saveOrUpdate(productGroupRecord);
    }
    
    public void saveUpdateProductSubgroup(Session session, ChProductSubgroup productSubgroupRecord) {
        session.saveOrUpdate(productSubgroupRecord);
    }
    
    @Transactional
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
    
    @Transactional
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
    
    @Transactional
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
        cr.addOrder(Order.asc("productSubgroup"));
        List<ChProductSubgroup> productSubGroupList = cr.list();
        return productSubGroupList;
    }
}
