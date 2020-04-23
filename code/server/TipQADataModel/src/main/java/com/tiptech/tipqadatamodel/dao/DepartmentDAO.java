// LINT_TAG CDAA1E3144C6288D2AEF98E998D8228C40FF3A603F17C9912E0B866F2A4280E8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.dto.CodeMaintenanceDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormDepartmentListRequestDTO;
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
 * @author Anand
 */

@Repository(value = "DepartmentDAO")
@Transactional
public class DepartmentDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    

    public List<GDepartments> getDepartmentNumber(List<String> businessUnitList, FindFormDepartmentListRequestDTO req){
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GDepartments.class);
        
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        if(!StringHelper.isNullorEmpty(req.getDeptCode())){
            if(req.getDeptCode().contains("%") || req.getDeptCode().contains("_")){
                cr.add(Restrictions.like("deptCode", req.getDeptCode()));
            }else{
                cr.add(Restrictions.eq("deptCode", req.getDeptCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getDeptName())){
            if(req.getDeptName().contains("%") || req.getDeptName().contains("_")){
                cr.add(Restrictions.like("deptName", req.getDeptName()));
            }else{
                cr.add(Restrictions.eq("deptName", req.getDeptName()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getDeptNumber())){
            if(req.getDeptNumber().contains("%") || req.getDeptNumber().contains("_")){
                cr.add(Restrictions.like("deptNumber", req.getDeptNumber()));
            }else{
                cr.add(Restrictions.eq("deptNumber", req.getDeptNumber()));
            } 
        }
        cr.addOrder(Order.asc("deptCode"));
        List<GDepartments> departmentCodes = cr.list();
        
        return departmentCodes;
    }
    
    public GDepartments getDepartmentByDeptNumber(List<String> businessUnitList, String deptNumber){
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GDepartments.class);
        
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("deptNumber", deptNumber));
        
        GDepartments department = (GDepartments) cr.uniqueResult();
        
        return department;
    }
    public List<GDepartments> getDepartmentList(List<String> businessUnitList, CodeMaintenanceDepartmentListRequestDTO req){
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GDepartments.class);
        
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", req.getrStatus()));
        
        if(!StringHelper.isNullorEmpty(req.getDeptCode())){
            if(req.getDeptCode().contains("%") || req.getDeptCode().contains("_")){
                cr.add(Restrictions.like("deptCode", req.getDeptCode()));
            } else {
                cr.add(Restrictions.eq("deptCode", req.getDeptCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getDeptName())){
            if(req.getDeptName().contains("%") || req.getDeptName().contains("_")){
                cr.add(Restrictions.like("deptName", req.getDeptName()));
            }else{
                cr.add(Restrictions.eq("deptName", req.getDeptName()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getDeptNumber())){
            if(req.getDeptNumber().contains("%") || req.getDeptNumber().contains("_")){
                cr.add(Restrictions.like("deptNumber", req.getDeptNumber()));
            }else{
                cr.add(Restrictions.eq("deptNumber", req.getDeptNumber()));
            } 
        }
        
        List<GDepartments> departmentList = cr.list();
        
        return departmentList;
    }
    
    public GDepartments saveOrUpdateDepartmentRecord(GDepartments record, boolean isNew) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew){
                session.save(record);
            } else {
                session.update(record);
            }
            tx.commit();
        } catch (Exception e) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return record;
    }
        
}
