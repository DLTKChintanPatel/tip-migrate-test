/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaType;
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

@Repository(value = "CaTypeDAO")
@Transactional
public class CaTypeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
     
     public List<CaType> getCaTypes (List<String> businessUnitList,Long typeRev ){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(CaType.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("typeRev", typeRev));
        List<CaType> CaTypes = ca.list();   
        return CaTypes;
      }
    
}
