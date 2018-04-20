/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
 * @author rs
 */

@Repository(value = "WarehouseDAO")
@Transactional
public class WarehouseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GWarehouse> getWarehouseList(List<String> businessUnits, String warehouse, String location, String country,String reqBaanAutomation, String autoCompleteReceiver){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWarehouse.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!StringHelper.isNullorEmpty(warehouse)){
           if(warehouse.contains("%") || warehouse.contains("_")){
               cr.add(Restrictions.like("warehouse", warehouse));
           }else{
               cr.add(Restrictions.eq("warehouse", warehouse));
           }
        }
        if(!StringHelper.isNullorEmpty(location)){
           if(location.contains("%") || location.contains("_")){
               cr.add(Restrictions.like("location", location));
           }else{
               cr.add(Restrictions.eq("location", location));
           }
        }
        if(!StringHelper.isNullorEmpty(country)){
           if(country.contains("%") || country.contains("_")){
               cr.add(Restrictions.like("country", country));
           }else{
               cr.add(Restrictions.eq("country", country));
           }
        }
        if(!StringHelper.isNullorEmpty(reqBaanAutomation)){
            cr.add(Restrictions.eq("reqBaanAutomation", reqBaanAutomation));
        }
        if(!StringHelper.isNullorEmpty(autoCompleteReceiver)){         
            cr.add(Restrictions.eq("autoCompleteReceiver", autoCompleteReceiver));
        }
        List<GWarehouse> warehouseList = cr.list();
        return warehouseList;
    }
}
