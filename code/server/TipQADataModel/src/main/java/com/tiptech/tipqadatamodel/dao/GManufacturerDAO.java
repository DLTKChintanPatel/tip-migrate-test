/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GManufacturer;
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
    
    public List<GManufacturer> getManufacturerList(List<String> businessUnits){
       Session session = sessionFactory.getCurrentSession();
               
       Criteria cr = session.createCriteria(GManufacturer.class);
       cr.add(Restrictions.in("businessUnit", businessUnits));
       cr.add(Restrictions.in("RStatus", "A"));
       
       List<GManufacturer> manufacturerRecord = cr.list();
       return manufacturerRecord;
    }

    public GManufacturer getManufacturer(String manufacturer, List<String> businessUnits){
       Session session = sessionFactory.getCurrentSession();
               
       Criteria cr = session.createCriteria(GManufacturer.class);
       cr.add(Restrictions.eq("manufacturer", manufacturer));
       cr.add(Restrictions.in("businessUnit", businessUnits));
       
       GManufacturer gManufacturer = (GManufacturer) cr.uniqueResult();
       
       return gManufacturer;
    }
    
}
