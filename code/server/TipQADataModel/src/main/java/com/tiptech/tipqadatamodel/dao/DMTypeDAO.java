/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmTypeHist;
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
@Repository(value = "DMTypeDAO")
@Transactional
public class DMTypeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public DmTypeHist getDmType(List<String> businessUnitList,long typeRev, String type ){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(DmTypeHist.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("dmTypeCode", typeRev));
        ca.add(Restrictions.eq("revision", type));
        DmTypeHist dmTypes = (DmTypeHist) ca.uniqueResult();   
        return dmTypes;
    }
    
}
