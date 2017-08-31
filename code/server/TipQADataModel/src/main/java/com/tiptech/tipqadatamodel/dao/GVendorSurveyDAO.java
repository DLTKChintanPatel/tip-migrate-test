/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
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
 * @author Dhaivat
 */
@Repository(value = "GVendorSurveyDAO")
@Transactional
public class GVendorSurveyDAO {
    @Autowired
    private SessionFactory sessionFactory;
        
    public boolean isSurveyApprovalClassUsed(String surveyApprovalClass, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendorSurvey.class);
        cr.add(Restrictions.eq("appClass", surveyApprovalClass));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GVendorSurvey> surveyApproval = cr.list();
        return surveyApproval.size() > 0;
    }
    
    public GVendorSurvey getSupplierRecord(String businessUnit,String supplier){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(GVendorSurvey.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("supplier", supplier));
       GVendorSurvey siSuppRecord = (GVendorSurvey) cr.uniqueResult();
       return siSuppRecord;
    }
}
