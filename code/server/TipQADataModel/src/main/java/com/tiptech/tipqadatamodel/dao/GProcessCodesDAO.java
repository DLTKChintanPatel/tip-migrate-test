/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GProcessCodes;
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
@Repository(value = "GProcessCodesDAO")
@Transactional
public class GProcessCodesDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GProcessCodes> getCaProcessCodes (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GProcessCodes.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("appliesToCa", 'T'));
        List<GProcessCodes> caProcessCodes = ca.list();   
        return caProcessCodes;
      }
     
      public List<GProcessCodes> getProcessCodesForNc (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProcessCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("appliesToNcCreate", 'T'));
        List<GProcessCodes> processCodes = cr.list();   
        return processCodes;
      }
    
}
