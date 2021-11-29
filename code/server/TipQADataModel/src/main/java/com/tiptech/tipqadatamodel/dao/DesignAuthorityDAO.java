// LINT_TAG 6C136350D8089740D10315E62B400645B2DE0BB92A64E58B3D883C39DF1131A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDesignAuthority;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "DesignAuthorityDAO")
@Transactional
public class DesignAuthorityDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GDesignAuthority> getDesignAuthorityList(String designAuthority, String description, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDesignAuthority.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(designAuthority)){
            if(designAuthority.contains("%") || designAuthority.contains("_")){
                cr.add(Restrictions.like("designAuthority", designAuthority));
            }else{
                cr.add(Restrictions.eq("designAuthority", designAuthority));
            }
        }
        
        if(!StringHelper.isNullorEmpty(description)){
            if(description.contains("%") || description.contains("_")){
                cr.add(Restrictions.like("description", description));
            }else{
                cr.add(Restrictions.eq("description", description));
            }
        }
        cr.addOrder(Order.asc("designAuthority"));
        List<GDesignAuthority> response = cr.list();
        
        return response;
    } 
    
    public void updateSaveDesignAuthority(GDesignAuthority designAuthority, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                designAuthority.setRStatus("A");
                session.save(designAuthority);
            }
            else{
                session.update(designAuthority);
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
    
    public GDesignAuthority getDesignAuthorityCode (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDesignAuthority.class);
        cr.add(Restrictions.eq("designAuthority", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));

        GDesignAuthority gBinLocationCodes = (GDesignAuthority) cr.uniqueResult();   
        return gBinLocationCodes;        
    }
}
