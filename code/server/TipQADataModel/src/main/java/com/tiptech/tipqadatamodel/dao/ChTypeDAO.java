// LINT_TAG 182FC45A1B5B1EB24189F68EE9C7986288793345E7336029A1F579AEA511F769
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChType;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "ChTypeDAO")
@Transactional
public class ChTypeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public ChType getChType( String type, long typeRev, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(ChType.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        if(typeRev > 0){
           ca.add(Restrictions.eq("typeRev", typeRev)); 
        }else{
            ca.add(Restrictions.eq("RStatus", "A")); 
        }
        ca.add(Restrictions.eq("chType", type));
        ChType caTypes = (ChType) ca.uniqueResult();   
        return caTypes;
    }
    
    public List<ChType> getChTypesToCreate(List<String> chTypesToCreate, List<String> businessUnitList) throws Exception {
        List<ChType> chTypes = null;
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ChType.class);
        cr.add(Restrictions.in("chType", chTypesToCreate));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("chType"));
        cr.addOrder(Order.asc("typeOrder"));
        chTypes = cr.list();
        return chTypes;
    }
    
}
