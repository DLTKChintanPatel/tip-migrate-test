/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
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

    public List<GDefectLocation> getDefectLocations(String moduleType, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GDefectLocation.class);

        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));

        return (List<GDefectLocation>) cr.list();
    }
    
     public List<GDefectLocation> getCaDefectLocation (List<String> businessUnits, String caType, String useCaToDefectLocation){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectLocation.class);
        if(useCaToDefectLocation.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeDefectLocationRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnits));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("defectLocation")));
            cr.add(Subqueries.propertyIn("defectLocation", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("appliesToCa", "T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GDefectLocation> caDefectLocation = cr.list();   
        return caDefectLocation;
      }
    
}
