/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.sql.JoinType;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository
@Transactional
public class DefectCodesDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<GDefectCodes> getDefectCodes(String moduleType, String aBusinessUnit, String aParentBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(aBusinessUnit);
        businessUnitList.add(aParentBusinessUnit);
        Criteria cr = session.createCriteria(GDefectCodes.class);
        
        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (List<GDefectCodes>) cr.list();
    }
   
    public GDefectCodes getDefectCode(String moduleType, String defectCode, String businessUnit, String masterBusinessUnit) { 
        Session session = sessionFactory.getCurrentSession();

        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);

        Criteria cr = session.createCriteria(GDefectCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("defectCode", defectCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }
        if ("SN".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToSn", "T"));
        }
        
        return (GDefectCodes) cr.uniqueResult();
    }
    
    public List<GDefectCodes> getDefectCodesSN(SnSetup snSetup){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectCodes.class, "gdefectcodes");
        cr.add(Restrictions.eq("appliesToSn", "T"));
        cr.add(Restrictions.eq("businessUnit", snSetup.getBusinessUnit()));
        if("T".equals(snSetup.getUseOperationToDefectRel())){
            cr.createAlias("gdefectcodes.businessUnit", "businessUnit", JoinType.INNER_JOIN);
            cr.createAlias("gdefectcodes.operationCode", "operationCode", JoinType.INNER_JOIN);
        }
        
        return cr.list();
    }


}
