/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocRel;
import com.tiptech.tipqadatamodel.domain.GProcessToDefectRel;
import com.tiptech.tipqadatamodel.domain.NcTypDefCdRel;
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

@Repository(value = "DefectCodesDAO")
@Transactional
public class DefectCodesDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<GDefectCodes> getDefectCodes(String moduleType, String aBusinessUnit, String aParentBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(aBusinessUnit);
        businessUnitList.add(aParentBusinessUnit);
        Criteria cr = session.createCriteria(GDefectCodes.class);
        
        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (List<GDefectCodes>) cr.list();
    }
   
    public GDefectCodes getDefectCode(String moduleType, String defectCode, String businessUnit, String masterBusinessUnit) { 
        Session session = sessionFactory.getCurrentSession();

        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);

        Criteria cr = session.createCriteria(GDefectCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("defectCode", defectCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }
        
        return (GDefectCodes) cr.uniqueResult();
    }
    
    public List<GDefectCodes> getDefectCodesForNc(List<String> businessUnitList, String ncType, String useNcToDef){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectCodes.class);
        if(useNcToDef.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(NcTypDefCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("ncType", ncType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("defectCode")));
            cr.add(Subqueries.propertyIn("defectCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("appliesToNc","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GDefectCodes> defectCodeForNc = cr.list();   
        return defectCodeForNc;
    }
    
    public List<GDefectCodes> getDefectCodesBasedOnProcCodeForNc(List<String> businessUnitList, String processCode){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectCodes.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(GProcessToDefectRel.class);
        detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
        detachedCr.add(Restrictions.eq("processCode", processCode));
        detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("defectCode")));
        cr.add(Subqueries.propertyIn("defectCode", detachedCr));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("appliesToNc","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GDefectCodes> defectCodeForNcBasedonProcCode = cr.list();   
        return defectCodeForNcBasedonProcCode;
    }
    
    public List<GDefectCodes> getDefectCodesBasedOnDefLocForNc(List<String> businessUnitList, String defectLocation){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectCodes.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(GDefectLocRel.class);
        detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
        detachedCr.add(Restrictions.eq("defectLocation", defectLocation));
        detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("defectCode")));
        cr.add(Subqueries.propertyIn("defectCode", detachedCr));
        cr.add(Restrictions.eq("appliesToNc","T"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GDefectCodes> defectCodeForNcBasedonDefLoc = cr.list();   
        return defectCodeForNcBasedonDefLoc;
    }
    
}
