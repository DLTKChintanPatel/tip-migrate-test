// LINT_TAG FD65AFB9BCE48B4560526B0E5378219B9599F9453226422DE4C7663C65E0AF74
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtToolFamily;
import com.tiptech.tipqadatamodel.dto.GtToolFamilyRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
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

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author CSD5602
 */
@Repository(value = "GtToolFamilyDAO")
@Transactional
public class GtToolFamilyDAO extends BaseDAO {
 
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GtToolFamily> getGtToolFamily(List<String> businessUnits, GtToolFamilyRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolFamily.class);

         if (!StringHelper.isNullorEmpty(req.getToolFamily())) {
            if (req.getToolFamily().contains("%") || req.getToolFamily().contains("_")) {
                cr.add(Restrictions.like("toolFamily", req.getToolFamily()));
            } else {
                cr.add(Restrictions.eq("toolFamily", req.getToolFamily()));
            }
        }    
        if (!StringHelper.isNullorEmpty(req.getToolFamilyDesc())) {
            if (req.getToolFamilyDesc().contains("%") || req.getToolFamilyDesc().contains("_")) {
                cr.add(Restrictions.like("toolFamilyDesc", req.getToolFamilyDesc()));
            } else {
                cr.add(Restrictions.eq("toolFamilyDesc", req.getToolFamilyDesc()));
            }
        }        
        if (req.getRevision()!=0) {
                cr.add(Restrictions.like("revision", req.getRevision()));
            } 
        if (req.getGtGoodCal()!=null) {
                cr.add(Restrictions.like("gtGoodCal", req.getGtGoodCal()));
            } 
        if (req.getGtBadCal()!=null) {
                cr.add(Restrictions.like("gtBadCal", req.getGtBadCal()));
            }
        if (req.getPrcntGoodFreq()!=null) {
                cr.add(Restrictions.like("prcntGoodFreq", req.getPrcntGoodFreq()));
            }
        if (req.getPrcntBadFreq()!=null) {
                cr.add(Restrictions.like("prcntBadFreq", req.getPrcntBadFreq()));
            }
        if (req.getMinFreq()!=null) {
                cr.add(Restrictions.like("minFreq", req.getMinFreq()));
            }
        if (req.getMaxFreq()!=null) {
                cr.add(Restrictions.like("maxFreq", req.getMaxFreq()));
            }
         if (req.getDateModified()!=null) {
                cr.add(Restrictions.like("dateModified", req.getDateModified()));
            }
         if (!StringHelper.isNullorEmpty(req.getWhoModified())) {
            if (req.getWhoModified().contains("%") || req.getWhoModified().contains("_")) {
                cr.add(Restrictions.like("whoModified", req.getWhoModified()));
            } else {
                cr.add(Restrictions.eq("whoModified", req.getWhoModified()));
            }
        }   
         if (!StringHelper.isNullorEmpty(req.getActivateFreqAdj())) {
            if (req.getActivateFreqAdj().contains("%") || req.getActivateFreqAdj().contains("_")) {
                cr.add(Restrictions.like("activateFreqAdj", req.getActivateFreqAdj()));
            } else {
                cr.add(Restrictions.eq("activateFreqAdj", req.getActivateFreqAdj()));
            }
        }   
         if (!StringHelper.isNullorEmpty(req.getReqCalAdjustment())) {
            if (req.getReqCalAdjustment().contains("%") || req.getReqCalAdjustment().contains("_")) {
                cr.add(Restrictions.like("reqCalAdjustment", req.getReqCalAdjustment()));
            } else {
                cr.add(Restrictions.eq("reqCalAdjustment", req.getReqCalAdjustment()));
            }
        }   
         if (req.getGtCronRunDate()!=null) {
                cr.add(Restrictions.like("gtCronRunDate", req.getGtCronRunDate()));
            }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        
         if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        }
        // RStaus & priority   
        //  cr.add(Restrictions.eq("RStatus", req.getRStatus()));       
        cr.addOrder(Order.asc("toolFamily"));
        List<GtToolFamily> list = cr.list();
        return list;

    }
    
    
    public GtToolFamily getGtToolFamily(String toolFamily,String status, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolFamily.class);
        cr.add(Restrictions.eq("toolFamily", toolFamily));
        cr.add(Restrictions.eq("RStatus", status));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        GtToolFamily response = (GtToolFamily) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateGtToolFamily(GtToolFamily gtToolFamily, boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtToolFamily);
            } else {
                session.update(gtToolFamily);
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
       public void deleteToolFamily(GtToolFamily gtToolFamily) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(gtToolFamily);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    
    }
    
    public List<GtToolFamily> getGtToolFamilyList(String businessUnit, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if (StringUtils.isNotEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        }
        List<GtToolFamily> response = queryList(GtToolFamily.class, conditions);
        return response;
    }

    public List<GtToolFamily> getDuplicateGtToolFamilyList(String toolFamily, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "toolFamily", toolFamily));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GtToolFamily> response = queryList(GtToolFamily.class, conditions);
        return response;
    }

    public GtToolFamily getDuplicateGtToolFamily(String toolFamily, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "toolFamily", toolFamily));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GtToolFamily response = querySingle(GtToolFamily.class, conditions);
        return response;
    }
    
    public GtToolFamily getGtToolFamily(String toolFamily, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "toolFamily", toolFamily));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        GtToolFamily response = querySingle(GtToolFamily.class, conditions);
        return response;
    }

    public List<GtToolFamily> getGtToolFamilyList(List<String> toolFamilyList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "toolFamily", toolFamilyList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GtToolFamily.class, conditions);
    }
}
