/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.MatchMode;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

/**
 *
 * @author jmc
 */
@Repository(value = "GBusinessUnitDAO")
@Transactional
public class GBusinessUnitDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GBusinessUnit getHostOrganizations(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GBusinessUnit.class);
        Projection proj = Projections.max("businessUnitRev");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));    
        maxRevisionQuery.setProjection(proj);      
        
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("businessUnitRev", maxRevisionQuery));
       
        List<GBusinessUnit> gBusinessUnitList = cr.list();

        if ( gBusinessUnitList.isEmpty()){
            GBusinessUnit gBusinessUnit = new GBusinessUnit();
            gBusinessUnit.setBusinessUnit(businessUnit);
            return gBusinessUnit;
        } else {
            return (GBusinessUnit)gBusinessUnitList.get(0);
        }
            
    }    
}
