/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SessionFactory;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "GComplaintCodeDAO")
@Transactional
public class GComplaintCodeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GComplaintCode getComplaintCode (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GComplaintCode.class);
        cr.add(Restrictions.eq("complaintCode", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));

        GComplaintCode complaintCodes = (GComplaintCode) cr.uniqueResult();   
        return complaintCodes;        
    }
    
    public List<GComplaintCode> getComplaintCodes(String complaintCode, String complaintDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GComplaintCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(complaintCode)){
            if(complaintCode.contains("%") || complaintCode.contains("_")){
                cr.add(Restrictions.like("complaintCode", complaintCode));
            }else{
                cr.add(Restrictions.eq("complaintCode", complaintCode));
            }
        }
        
        if(!StringHelper.isNullorEmpty(complaintDesc)){
            if(complaintDesc.contains("%") || complaintDesc.contains("_")){
                cr.add(Restrictions.like("complaintDesc", complaintDesc));
            }else{
                cr.add(Restrictions.eq("complaintDesc", complaintDesc));
            }
        }
     
        List<GComplaintCode> complaintCodes = cr.list();
        
        return complaintCodes;
    } 
    
    public void updateSaveComplaintCode(GComplaintCode complaintCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                complaintCode.setRStatus("A");
                session.save(complaintCode);
            }
            else{
                session.update(complaintCode);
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
