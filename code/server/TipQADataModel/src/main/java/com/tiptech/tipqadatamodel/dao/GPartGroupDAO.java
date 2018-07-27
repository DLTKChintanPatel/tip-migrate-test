// LINT_TAG C69D1C0316194C38C1B5EC192E7E0B8AD640E5BB97DA11A7752602BFA303BCA1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GPartGroup;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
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
 * @author Dhaivat
 */
@Repository(value = "GPartGroupDAO")
@Transactional
public class GPartGroupDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
      public List<GPartGroup> getPartGroupForPartGroupQuery(List<String> businessUnitList, String partGroup, String partGroupDesc){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(GPartGroup.class);
       cr.add(Restrictions.in("businessUnit", businessUnitList));
       cr.add(Restrictions.eq("RStatus", "A"));
       if(!isNullorEmpty(partGroup)){
           cr.add(Restrictions.like("partGroup", partGroup));
       }
       if(!isNullorEmpty(partGroupDesc)){
           cr.add(Restrictions.like("partGroupDesc", partGroupDesc));
       }
       List<GPartGroup> gPartGroupList = cr.list();
       return gPartGroupList;
    }
      
    public List<GPartGroup> getPartGroupList(List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GPartGroup.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GPartGroup> partGroup = cr.list();   
        return partGroup;
    }
    
    public GPartGroup getPartGroup(String partGroup, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GPartGroup.class);
        cr.add(Restrictions.eq("partGroup", partGroup));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        GPartGroup commCodes = (GPartGroup) cr.uniqueResult();   
        return commCodes;
    }
}

