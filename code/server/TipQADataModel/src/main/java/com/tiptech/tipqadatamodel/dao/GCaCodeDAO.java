// LINT_TAG 6A3DB8CC0F0FB3D0F8B0BFBE20E9FA5B6021EC9B02BA792E92C33B87E51B8AAB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import com.tiptech.tipqadatamodel.domain.GCaCode;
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
 * @author Anand
 */
@Repository(value = "GCaCodeDAO")
@Transactional
public class GCaCodeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GCaCode> getCaCodeForCa (List<String> businessUnitList, String caType, String useCaToCa){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCaCode.class);
        if(useCaToCa.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeCaCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("correctCode")));
            cr.add(Subqueries.propertyIn("correctCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("caTrace","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCaCode> CaCode = cr.list();   
        return CaCode;
    }
    
    public List<GCaCode> getCaCodeForNc (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCaCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("ncTrace","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCaCode> CaCode = cr.list();   
        return CaCode;
    }
    
    public List<GCaCode> getCaCodeForCh(List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCaCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("chTrace","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCaCode> CaCode = cr.list();   
        return CaCode;
    }
}
