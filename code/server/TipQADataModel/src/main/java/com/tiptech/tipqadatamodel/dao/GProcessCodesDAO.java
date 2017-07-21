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
    
     public List<GProcessCodes>  getCaProcessCodes (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GProcessCodes.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        List<GProcessCodes> CaProcessCodes = ca.list();   
        return CaProcessCodes;
      }
    
}
