/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDllCodes;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mwi
 */
@Repository(value = "GDllCodesDAO")
@Transactional
public class GDllCodesDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<Object> getGDllCodeList (List<String> businessUnitList, long codeTypeSn){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDllCodes.class);
        cr.setProjection(Projections.projectionList().add(Projections.property("codeId"), "codeId"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("codetypeSn", codeTypeSn));
        cr.addOrder(Order.asc("codeId"));
        List<Object> GDllCodeList = cr.list();   
        return GDllCodeList;
    }
}