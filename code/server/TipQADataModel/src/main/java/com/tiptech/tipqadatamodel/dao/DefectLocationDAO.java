/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "DefectLocationDAO")
@Transactional
public class DefectLocationDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<GDefectLocation> getDefectLocations(String moduleType, String aBusinessUnit, String aParentBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();

        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(aBusinessUnit);
        businessUnitList.add(aParentBusinessUnit);
        Criteria cr = session.createCriteria(GDefectLocation.class);

        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }

        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));

        return (List<GDefectLocation>) cr.list();
    }
    
     public List<GDefectLocation> getCaDefectLocation (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GDefectLocation.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("RStatus", "A"));
        List<GDefectLocation> CaDefectLocation = ca.list();   
        return CaDefectLocation;
      }
    
}
