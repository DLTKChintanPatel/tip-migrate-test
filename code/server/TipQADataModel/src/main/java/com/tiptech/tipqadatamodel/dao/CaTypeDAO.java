// LINT_TAG 23E54325701F53F0B48BC900915E4002E71189D4C41491D21EBA637A8BF469BE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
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
 * @author Anand
 */

@Repository(value = "CaTypeDAO")
@Transactional
public class CaTypeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
     
    public CaTypeHist getCaType(List<String> businessUnitList,long typeRev, String type ){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(CaTypeHist.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("typeRev", typeRev));
        ca.add(Restrictions.eq("type", type));
        CaTypeHist caTypes = (CaTypeHist) ca.uniqueResult();   
        return caTypes;
    }
    
    public List<CaType> getCaTypesToCreate(List<String> caTypesToCreate, List<String> businessUnitList, String module){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(CaType.class);
        ca.add(Restrictions.in("type", caTypesToCreate));
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        if ("PS".equals(module)) {
            ca.add(Restrictions.eq("appliesToPs", "T"));
        }
        
        ca.addOrder(Order.asc("typeOrder"));
        List<CaType> CaTypesForCa = ca.list();   
        return CaTypesForCa;
    }
    
    public CaType getCaType(List<String> businessUnitList, String type ){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(CaType.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("type", type));
        CaType caTypes = (CaType) ca.uniqueResult();   
        return caTypes;
    }
    
}
