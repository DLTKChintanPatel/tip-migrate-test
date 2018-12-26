// LINT_TAG 1C515446DB58014D8186D2ADAB970A9E1CF6C85DCCCE696F9B6D2FAA76827566
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.domain.TmPersonnelClass;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
 * @author rs
 */
@Repository(value = "TmCodeMaintDAO")
@Transactional
public class TmCodeMaintDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public TmJobCode getJobTypeCode (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmJobCode.class);
        cr.add(Restrictions.eq("jobCode", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        TmJobCode tmJobCode = (TmJobCode) cr.uniqueResult();   
        return tmJobCode;        
    }
    
    public List<TmJobCode> getJobTypeCodes(String jobCode, String jobCodeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmJobCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(jobCode)){
            if(jobCode.contains("%") || jobCode.contains("_")){
                cr.add(Restrictions.like("jobCode", jobCode));
            }else{
                cr.add(Restrictions.eq("jobCode", jobCode));
            }
        }
        
        if(!StringHelper.isNullorEmpty(jobCodeDesc)){
            if(jobCodeDesc.contains("%") || jobCodeDesc.contains("_")){
                cr.add(Restrictions.like("jobCodeDesc", jobCodeDesc));
            }else{
                cr.add(Restrictions.eq("jobCodeDesc", jobCodeDesc));
            }
        }
     
        List<TmJobCode> jobCodes = cr.list();
        
        return jobCodes;
    } 
    
    public TmPersonnelClass getPersonnelClass (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelClass.class);
        cr.add(Restrictions.eq("personnelClass", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        TmPersonnelClass tmPersonnelClass = (TmPersonnelClass) cr.uniqueResult();   
        return tmPersonnelClass;        
    }
    
    public List<TmPersonnelClass> getPersonnelClassList(String personnelClass, String personnelClassDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelClass.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(personnelClass)){
            if(personnelClass.contains("%") || personnelClass.contains("_")){
                cr.add(Restrictions.like("personnelClass", personnelClass));
            }else{
                cr.add(Restrictions.eq("personnelClass", personnelClass));
            }
        }
        
        if(!StringHelper.isNullorEmpty(personnelClassDesc)){
            if(personnelClassDesc.contains("%") || personnelClassDesc.contains("_")){
                cr.add(Restrictions.like("personnelClassDesc", personnelClassDesc));
            }else{
                cr.add(Restrictions.eq("personnelClassDesc", personnelClassDesc));
            }
        }
     
        List<TmPersonnelClass> list = cr.list();
        
        return list;
    } 
    
}
