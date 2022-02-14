// LINT_TAG 337CF00F4AB913E4B8D68FE082F29DC31CB20735CEA420C50815E5CADE293B03
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChTypeToComplaint;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */

@Repository(value = "GComplaintCodeDAO")
@Transactional
public class GComplaintCodeDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GComplaintCode getComplaintCode (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GComplaintCode.class);
        cr.add(Restrictions.eq("complaintCode", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));

        List<GComplaintCode> complaintCodes = cr.list(); 
        GComplaintCode complaintCode = !complaintCodes.isEmpty() ? complaintCodes.get(0) : new GComplaintCode();
        return complaintCode;
    }

    public GComplaintCode getActiveComplaintCode (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GComplaintCode.class);
        cr.add(Restrictions.eq("complaintCode", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));

        GComplaintCode complaintCodes = (GComplaintCode) cr.uniqueResult();
        return complaintCodes;
    }
    
    public List<GComplaintCode> getComplaintCodeBasedOnChType(List<String> businessUnits, String chType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GComplaintCode.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(ChTypeToComplaint.class);
        detachedCr.add(Restrictions.in("businessUnit", businessUnits));
        detachedCr.add(Restrictions.eq("chType", chType));
        detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("complaintCode")));
        cr.add(Subqueries.propertyIn("complaintCode", detachedCr));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("complaintCode"));
        List<GComplaintCode> complaintCodeBasedOnChType = cr.list();   
        return complaintCodeBasedOnChType;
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
        cr.addOrder(Order.asc("complaintCode"));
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

    public List<GComplaintCode> getGComplaintCodeList(List<String> complaintCodeList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "complaintCode", complaintCodeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GComplaintCode.class, conditions);
    }
}
