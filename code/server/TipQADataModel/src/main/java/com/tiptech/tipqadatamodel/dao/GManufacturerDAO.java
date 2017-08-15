/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import java.util.ArrayList;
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
@Repository(value = "GManufacturerDAO")
@Transactional
public class GManufacturerDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
      public List<GManufacturer> getManufacturer(String businessUnit,String masterBusinessUnit){
       Session session = sessionFactory.getCurrentSession();
       
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);
        
       Criteria cr = session.createCriteria(GManufacturer.class);
       cr.add(Restrictions.in("businessUnit", businessUnitList));
       List<GManufacturer> manufacturerRecord = cr.list();
       return manufacturerRecord;
    }
      
}
