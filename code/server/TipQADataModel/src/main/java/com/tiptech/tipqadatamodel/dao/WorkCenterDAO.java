// LINT_TAG 944708111504F9C75DE510D180E93FA8DB2D153316880569227871A4CA765E5B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.dto.FindFormWorkCenterRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */

@Repository(value = "WorkCenterDAO")
@Transactional
public class WorkCenterDAO extends BaseDAO {
    
    public GWorkCenter getWorkCenter(String workCenter, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GWorkCenter.class);
        cr.add(Restrictions.eq("workCenter", workCenter));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (GWorkCenter) cr.uniqueResult();
    }
    
    public List<GWorkCenter> getWorkCenterList(FindFormWorkCenterRequestDTO req, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GWorkCenter.class);
        
        if(!StringHelper.isNullorEmpty(req.getrStatus())){
            cr.add(Restrictions.eq("RStatus", req.getrStatus()));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(req.getWorkCenter())){
            if(req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")){
                cr.add(Restrictions.like("workCenter", req.getWorkCenter()));
            }else{
                cr.add(Restrictions.eq("workCenter", req.getWorkCenter()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                cr.add(Restrictions.like("wcDesc", req.getDescription()));
            }else{
                cr.add(Restrictions.eq("wcDesc", req.getDescription()));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.addOrder(Order.asc("workCenter"));
        List<GWorkCenter> response = cr.list();
        return response;
    }
    
    public GWorkCenter getWorkCenterRecord(String workCenter, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GWorkCenter.class);
        cr.add(Restrictions.eq("workCenter", workCenter));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        return (GWorkCenter) cr.uniqueResult();
    }
    
    public void updateSaveWorkCenter(GWorkCenter workCenter, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                workCenter.setRStatus("A");
                session.save(workCenter);
            }
            else{
                session.update(workCenter);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
}
