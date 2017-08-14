/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCauseCodes;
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
 * @author Anand
 */
@Repository(value = "GCauseCodesDAO")
@Transactional
public class GCauseCodesDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GCauseCodes> getCaCauseCodesForCa (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GCauseCodes.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("caTrace","T"));
        List<GCauseCodes> CaCauseCodes = ca.list();   
        return CaCauseCodes;
      }
     
     public List<GCauseCodes> getCauseCodesForNc(List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GCauseCodes.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("ncTrace","T"));
        List<GCauseCodes> causeCodes = ca.list();   
        return causeCodes;
      }
}
