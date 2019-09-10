// LINT_TAG CF949BD85D70252072A9A3D3E173D1FDA4D84FDD2FCB6AA4D5C45FAAE3E6CBBF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.List;
import org.apache.commons.lang.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "SrQICCodesDAO")
@Transactional
public class SrQICCodesDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<SrQICCodes> getSrQICCodesList(List<String> businessUnitList, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQICCodes.class);
        if(StringUtils.isNotEmpty(rStatus) && "A".equals(rStatus)){
            cr.add(Restrictions.eq("rStatus", "A"));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        return (List<SrQICCodes>) cr.list();
    }
     
    public List<SrQICCodes> getSrQICCodesList(List<String> businessUnitList, String rStatus, String code, String desc) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQICCodes.class);
        if(StringUtils.isNotEmpty(rStatus) && "I".equals(rStatus)){
            cr.add(Restrictions.eq("rStatus", "I"));
        } else {
            cr.add(Restrictions.eq("rStatus", "A"));
        }
        if(!StringHelper.isNullorEmpty(code)){
            if(code.contains("%") || code.contains("_")){
                cr.add(Restrictions.like("qicCode", code));
            }else{
                cr.add(Restrictions.eq("qicCode", code));
            }
        }
        if(!StringHelper.isNullorEmpty(desc)){
            if(desc.contains("%") || desc.contains("_")){
                cr.add(Restrictions.like("qicDesc", desc));
            }else{
                cr.add(Restrictions.eq("qicDesc", desc));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        return (List<SrQICCodes>) cr.list();
    }
        
    public List<SrQICCodes> isSrQICCodeExists(List<String> businessUnitList, String qicCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQICCodes.class);
        cr.add(Restrictions.eq("qicCode", qicCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrQICCodes> srQICCodeList = cr.list();
        return srQICCodeList;
    }
    
    public SrQICCodes getSrQICCode(String qicCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQICCodes.class);
        cr.add(Restrictions.eq("qicCode", qicCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        SrQICCodes srQICCode = (SrQICCodes) cr.uniqueResult();
        return srQICCode;
    }
    
    public Boolean createOrUpdateSrQICCode(SrQICCodes srQICCode) throws SQLException{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        srQICCode.setDateRevised(dateUtils.getCurrentDBDate());
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(srQICCode); 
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
    
    public boolean isQICCodeUsedBySupplier(String qicCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQicRanks.class);
        cr.add(Restrictions.eq("qicCode", qicCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrQicRanks> srQICRanks = cr.list();
        return srQICRanks.size() > 0;
    }
    
    public boolean isQICCodeUsedBySrCategory(String qicCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQicWeights.class);
        cr.add(Restrictions.eq("qicCode", qicCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrQicWeights> srQICWeights = cr.list();
        return srQICWeights.size() > 0;
    }
}
