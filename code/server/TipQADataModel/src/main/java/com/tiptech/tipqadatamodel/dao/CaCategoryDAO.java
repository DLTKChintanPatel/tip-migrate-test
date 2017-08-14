/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaCategory;
import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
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

@Repository(value = "CaCategoryDAO")
@Transactional
public class CaCategoryDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<CaCategory> getCaCategories (List<String> businessUnitList, String caType, String useCaToCategory){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(CaCategory.class);
        if(useCaToCategory.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeCategoryCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("caCategory")));
            cr.add(Subqueries.propertyIn("caCategory", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<CaCategory> CaCategories = cr.list();   
        return CaCategories;
      }    
    
}
