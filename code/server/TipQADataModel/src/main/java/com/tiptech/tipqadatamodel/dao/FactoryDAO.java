/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
 * @author lgh
 */

@Repository(value = "FactoryDAO")
@Transactional
public class FactoryDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    
    public GFactoryCode getFactory(String aFactory, String aBusinessUnit, String aParentBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(aBusinessUnit);
        businessUnitList.add(aParentBusinessUnit);
        
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.eq("factoryCode", aFactory));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        GFactoryCode gFactoryCode = (GFactoryCode) cr.uniqueResult();
        return gFactoryCode;
    }
    
    public List<GFactoryCode> getFactoryCodesBasedOnModule(String businessUnit, String module) {
        Session session = sessionFactory.getCurrentSession();
        GBusinessUnit record = businessUnitDAO.getGBusinessUnit(businessUnit);
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(record.getParentBu());
        Criteria cr = session.createCriteria(GFactoryCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!StringHelper.isNullorEmpty(module) && module.equals("AM")){
            cr.add(Restrictions.eq("appliesToAm", "T"));
        }
        
        List<GFactoryCode> factoryCodes = cr.list();
        return factoryCodes;     
    }
}
