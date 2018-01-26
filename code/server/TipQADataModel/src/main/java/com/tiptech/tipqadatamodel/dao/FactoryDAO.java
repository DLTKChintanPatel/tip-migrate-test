/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GFactoryCode;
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
 * @author lgh
 */

@Repository(value = "FactoryDAO")
@Transactional
public class FactoryDAO {
    @Autowired
    private SessionFactory sessionFactory;    
    
    public GFactoryCode getFactory(String aFactory, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
               
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.eq("factoryCode", aFactory));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        GFactoryCode gFactoryCode = (GFactoryCode) cr.uniqueResult();
        return gFactoryCode;
    }
    
    public List<GFactoryCode> getFactoryCodesBasedOnModule(List<String> businessUnits, String module) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        
        if(!StringHelper.isNullorEmpty(module)){
            cr.add(Restrictions.eq(StringHelper.formatAppliesTo(module), "T"));
        }
        
        List<GFactoryCode> factoryCodes = cr.list();
        return factoryCodes;     
    }
}
