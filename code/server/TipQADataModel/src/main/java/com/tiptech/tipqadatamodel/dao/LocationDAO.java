/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */

@Repository(value = "LocationDAO")
@Transactional
public class LocationDAO extends BaseDAO{
    
    /**
     *
     * @param location
     * @param businessUnit
     * @param parentBusinessUnit
     * @return Location record
     */
    public GLocationCodes getLocation(String location, String businessUnit, String parentBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(parentBusinessUnit);
        
        Criteria cr = session.createCriteria(GLocationCodes.class);
        cr.add(Restrictions.eq("locateCode", location));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        return (GLocationCodes) cr.uniqueResult();
    }
    
    /**
     *
     * @param businessUnit
     * @param RStatus
     * @return List of Location Codes for Asset Management (GT) for now!
     */
    public List<GLocationCodes> getLocationCodes(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GLocationCodes.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("appliesToGt", "T"));
        List<GLocationCodes> locationCodes = cr.list();
        return locationCodes;     
    }
    
}
