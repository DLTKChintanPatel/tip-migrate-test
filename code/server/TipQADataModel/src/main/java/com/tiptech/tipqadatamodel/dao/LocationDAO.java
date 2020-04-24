// LINT_TAG 11BF5D223BCF10EBE4013BD852EBA643F48095205089D89F0F7D3CCDCB99FD5A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GContractLocationRel;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.dto.FindFormLocationCodeRequestDTO;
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
 * @author mob
 */

@Repository(value = "LocationDAO")
public class LocationDAO extends BaseDAO{
    
    /**
     *
     * @param location
     * @param businessUnits
     * @return Location record
     */
    @Transactional
    public GLocationCodes getLocation(String location, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
               
        Criteria cr = session.createCriteria(GLocationCodes.class);
        cr.add(Restrictions.eq("locateCode", location));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (GLocationCodes) cr.uniqueResult();
    }
    
    /**
     *
     * @param businessUnits
     * @param RStatus
     * @return List of Location Codes for Asset Management (GT) for now!
     */
    @Transactional
    public List<GLocationCodes> getLocationCodes(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GLocationCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        cr.add(Restrictions.eq("appliesToGt", "T"));
        
        List<GLocationCodes> locationCodes = cr.list();
        return locationCodes;     
    }
    
    @Transactional
    public GLocationCodes getLocationCodeByModule(List<String> businessUnits, String module, String locateCode) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GLocationCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("locateCode", locateCode));
        
        if(!StringHelper.isNullorEmpty(module)){
            cr.add(Restrictions.eq(StringHelper.formatAppliesTo(module), "T"));
        }
        
        GLocationCodes locationCodes = (GLocationCodes) cr.uniqueResult();
        return locationCodes;     
    }
    
    @Transactional
    public List<GLocationCodes> getLocationCodesBasedOnModule(List<String> businessUnits, String module) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GLocationCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        if(!StringHelper.isNullorEmpty(module)){
            cr.add(Restrictions.eq(StringHelper.formatAppliesTo(module), "T"));
        }
        
        List<GLocationCodes> locationCodes = cr.list();
        return locationCodes;     
    }
    
    @Transactional
    public List<GLocationCodes> getLocationCodesPerModule(List<String> businessUnits, FindFormLocationCodeRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        return getLocationCodesPerModule(session, businessUnits, req);
    }
    
    public List<GLocationCodes> getLocationCodesPerModule(Session session, List<String> businessUnits, FindFormLocationCodeRequestDTO req) {
        Criteria cr = session.createCriteria(GLocationCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        if ("T".equals(req.getUseContractToLocation())) {
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GContractLocationRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnits));
            detachedCr.add(Restrictions.eq("contract", req.getContract()));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("locateCode")));
            cr.add(Subqueries.propertyIn("locateCode", detachedCr));            
        }
        
        if(!StringHelper.isNullorEmpty(req.getModuleType())){
            cr.add(Restrictions.eq(StringHelper.formatAppliesTo(req.getModuleType()), "T"));
        }
        if(!StringHelper.isNullorEmpty(req.getLocationCode())){
            String locCode = req.getLocationCode();
            if(locCode.contains("%") || locCode.contains("_")) {
                cr.add(Restrictions.like("locateCode", locCode));
            } else {
                cr.add(Restrictions.eq("locateCode", locCode));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            cr.add(Restrictions.eq("locateCodeDesc", req.getDescription()));
        }
        if(!StringHelper.isNullorEmpty(req.getPrimaryContact())){
            cr.add(Restrictions.eq("primaryLocationContact", req.getPrimaryContact()));
        }
        if(!StringHelper.isNullorEmpty(req.getSecondaryContact())){
            cr.add(Restrictions.eq("secondaryLocationContact", req.getSecondaryContact()));
        }
        if(!StringHelper.isNullorEmpty(req.getAlternateContact())){
            cr.add(Restrictions.eq("alternateLocationContact", req.getAlternateContact()));
        }
        cr.addOrder(Order.asc("locateCode"));
        List<GLocationCodes> locationCodes = cr.list();
        return locationCodes;     
    }
}
