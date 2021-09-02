// LINT_TAG 55134DBDA7B690068A479A2B30947CF13EAB73F11C548A48B6B19A37F419A096
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAppClass;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.List;
import org.apache.commons.lang.StringUtils;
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
 * @author Dhaivat
 */
@Repository(value = "GApprovalClassDAO")
@Transactional
public class GApprovalClassDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GAppClass> getSurveyApprovalClasses(List<String> businessUnitList, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GAppClass.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(StringUtils.isNotEmpty(rStatus) && "A".equals(rStatus)){
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        return (List<GAppClass>) cr.list();
    }
        
    public List<GAppClass> getSurveyApprovalClasses(List<String> businessUnitList, String rStatus, String appClass, String appDescription) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GAppClass.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(StringUtils.isNotEmpty(rStatus) && "A".equals(rStatus)){
            cr.add(Restrictions.eq("RStatus", "A"));
        } else if (StringUtils.isNotEmpty(rStatus) && "I".equals(rStatus)){
            cr.add(Restrictions.eq("RStatus", "I"));
        }
        if(!StringHelper.isNullorEmpty(appClass)){
            if(appClass.contains("%") || appClass.contains("_")){
                cr.add(Restrictions.like("appClass", appClass));
            }else{
                cr.add(Restrictions.eq("appClass", appClass));
            }
        }
        if(!StringHelper.isNullorEmpty(appDescription)){
            if(appDescription.contains("%") || appDescription.contains("_")){
                cr.add(Restrictions.like("appDescription", appDescription));
            }else{
                cr.add(Restrictions.eq("appDescription", appDescription));
            }
        }
        cr.addOrder(Order.asc("appClass"));
        return (List<GAppClass>) cr.list();
    }
        
    public List<GAppClass> isSurveyApprovalClassExists(List<String> businessUnitList, String approvalClass) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GAppClass.class);
        cr.add(Restrictions.eq("appClass", approvalClass));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GAppClass> surveyApprovalClasses = cr.list();
        return surveyApprovalClasses;
    }
    
    public GAppClass getSurveyApprovalClass(String approvalClass, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GAppClass.class);
        cr.add(Restrictions.eq("appClass", approvalClass));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GAppClass surveyApprovalClasses = (GAppClass) cr.uniqueResult();
        return surveyApprovalClasses;
    }
    
    public Boolean createOrUpdateSurveyApprovalClass(GAppClass gAppClass) throws SQLException{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        gAppClass.setDateRevised(dateUtils.getCurrentUTCDate());
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(gAppClass); 
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
}
