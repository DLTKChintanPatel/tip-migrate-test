// LINT_TAG A3EF00FBB16D107BA5EC8CFBE8AB557A1CCEB53F5F3A8E7F582BB6A1F1121792
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgCommCode;
import java.util.List;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "StgCommCodeDAO")
@Transactional
public class StgCommCodeDAO {
    
    final static Logger logger = LogManager.getLogger(StgCommCodeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public StgCommCode getCommodityCode(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(StgCommCode.class);
        Projection proj = Projections.max("intCommodityCodeSn");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit)); 
        maxRevisionQuery.setProjection(proj); 
 
        Criteria cr = session.createCriteria(StgCommCode.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("intCommodityCodeSn", maxRevisionQuery));
        StgCommCode commCode = (StgCommCode) cr.uniqueResult();   
        if (Objects.isNull(commCode)) {
            commCode = new StgCommCode();
        }
        return commCode;
    }
    
    public List<StgCommCode> getCommodities(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgCommCode.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("transType", "A"));
        List<StgCommCode> response = (List<StgCommCode>) cr.list();
        return response;
    }
    
//    //This can be moved to intBaseDAO, maybe?
//    public long getNextId(String businessUnit) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(StgCommCode.class);
//        cr.setProjection(Projections.max("intCommodityCodeSn"));
//
//        Long maxId = (Long) cr.uniqueResult();
//        long response = (isNull(maxId)) ? 1 : maxId + 1;
//        return response;
//    }

    public Boolean saveCommodityCode(StgCommCode commCode, Boolean isNewRecord) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            
            if (isNewRecord) {
                session.save(commCode);
            }
            else{
                session.update(commCode);
            }

            tx.commit();
            session.close();
            response = true;
        } 
        catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
        return response;
    }
    
}
