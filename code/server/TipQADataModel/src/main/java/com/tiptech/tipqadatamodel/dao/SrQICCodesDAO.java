// LINT_TAG 70C848CB32995F08D318117C0CA58B3752001C8B07226CB1415796E1AA16D183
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
import java.util.ArrayList;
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
    
     public List<SrQICCodes> getSrQICCodesList(List<String> businessUnitList, String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQICCodes.class);
        if(StringUtils.isNotEmpty(RStatus) && "A".equals(RStatus)){
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        return (List<SrQICCodes>) cr.list();
    }
     
    public List<SrQICCodes> getSrQICCodesList(List<String> businessUnitList, String RStatus, String code, String desc) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQICCodes.class);
        if(StringUtils.isNotEmpty(RStatus) && "I".equals(RStatus)){
            cr.add(Restrictions.eq("RStatus", "I"));
        } else {
            cr.add(Restrictions.eq("RStatus", "A"));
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
        srQICCode.setDateRevised(dateUtils.getCurrentUTCDate());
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

    public List<SrQICCodes> getSrQicCodeList(List<String> srQicCodeList, List<String> businessUnitList) {
        List<SrQICCodes> srQicCodeResponseList = new ArrayList<>();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "qicCode", srQicCodeList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        srQicCodeResponseList = queryList(SrQICCodes.class, conditions);

        return srQicCodeResponseList;
    }
}
