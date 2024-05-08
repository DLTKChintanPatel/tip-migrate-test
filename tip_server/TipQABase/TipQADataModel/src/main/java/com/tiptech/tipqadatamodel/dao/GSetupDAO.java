/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSetup;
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
 * @author lgh
 */

@Repository(value = "GSetupDAO")
@Transactional
public class GSetupDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public GSetup getGSetup() {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GSetup.class)
        .addOrder(Order.desc("gsetupSn"))
        .setMaxResults(1);
        
        GSetup result = (GSetup) cr.uniqueResult();
        return result;
    }
}
