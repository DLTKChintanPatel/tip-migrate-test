// LINT_TAG 7102B8C7373386B2C87B614D23E9D2043493CEC72D6C14BED84D2506370744C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.DbVersionInfo;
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
        return getGSetup(session);
    }
    
    public GSetup getGSetup(Session session) {
        Criteria cr = session.createCriteria(GSetup.class)
        .addOrder(Order.desc("gsetupSn"))
        .setMaxResults(1);
        
        GSetup result = (GSetup) cr.uniqueResult();
        
        DbVersionInfo versionInfo = new DbVersionInfo();
        result.setDbVersionInfo(versionInfo.getDatabaeVersionInfo(session));
        return result;
    }
    
    public List<GSetup> getGSetupHist() {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GSetup.class)
        .addOrder(Order.desc("gsetupSn"));
        
        List<GSetup> result = cr.list();
        return result;
    }
    
    public void saveGSetup(Session session, GSetup gSetup) {
        session.saveOrUpdate(gSetup);
    }
    
}
