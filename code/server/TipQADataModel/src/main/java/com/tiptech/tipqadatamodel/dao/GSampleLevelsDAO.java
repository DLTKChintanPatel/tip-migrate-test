// LINT_TAG 655D151779A0BECF119ACA4454D8D12CB3D1D7D5604EDCF26101964F3C72CA8F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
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
@Repository(value = "GSampleLevelsDAO")
public class GSampleLevelsDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public List<GSampleLevels> getInspectionLevelList(String businessUnit, String inspectionLevel, String inspLevelName) {
        Session session = sessionFactory.getCurrentSession();
        return getInspectionLevelList(session, businessUnit, inspectionLevel, inspLevelName);
    }
    
    public List<GSampleLevels> getInspectionLevelList(Session session, String businessUnit, String inspectionLevel, String inspLevelName) {
        Criteria cr = session.createCriteria(GSampleLevels.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if(!isNullorEmpty(inspectionLevel)){
            if(inspectionLevel.contains("%") || inspectionLevel.contains("_")){
                cr.add(Restrictions.like("inspectionLevel", inspectionLevel));
            }
            else{
                cr.add(Restrictions.eq("inspectionLevel", inspectionLevel));
            }
        }
        
        if(!isNullorEmpty(inspLevelName)){
            if(inspLevelName.contains("%") || inspLevelName.contains("_")){
                cr.add(Restrictions.like("inspLevelName", inspLevelName));
            }
            else{
                cr.add(Restrictions.eq("inspLevelName", inspLevelName));
            }
        }
        
        List<GSampleLevels> resultList = cr.list();
        return resultList;
    }
    
    @Transactional
    public GSampleLevels getInspectionLevel( String businessUnit, String inspectionLevel) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSampleLevels.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));      
        cr.add(Restrictions.eq("inspectionLevel", inspectionLevel));
        GSampleLevels resultList = (GSampleLevels) cr.uniqueResult();
        return resultList;
    }
}
