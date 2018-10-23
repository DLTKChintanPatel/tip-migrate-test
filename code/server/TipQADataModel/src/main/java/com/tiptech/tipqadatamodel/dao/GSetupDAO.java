// LINT_TAG CB2A6FAD27CE1D1DCD94B46AB1123999470DDBC16671337973AA180DCCCF2DF0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSetup;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "GSetupDAO")
@Transactional
public class GSetupDAO extends BaseDAO {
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
    
    public List<GSetup> getGSetupHist() {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GSetup.class)
        .addOrder(Order.desc("gsetupSn"));
        
        List<GSetup> result = cr.list();
        return result;
    }
    
}
