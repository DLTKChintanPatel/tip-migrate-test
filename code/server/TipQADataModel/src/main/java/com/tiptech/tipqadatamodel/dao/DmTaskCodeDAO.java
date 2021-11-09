// LINT_TAG 72BF982EC432D89134D5690EEF920B6C7BBD64E4DC2EBCFD5559704D5F4A77AD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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

import static java.util.Objects.isNull;

/**
 *
 * @author Ryali
 */

@Repository(value = "DmTaskCodeDAO")
@Transactional
public class DmTaskCodeDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger( DmTaskCodeDAO.class );
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public boolean saveDMTaskCode(GTaskCode dmTaskCode, boolean isNew) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.persist(dmTaskCode);
            } else {
                session.update(dmTaskCode);
            }
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }
    
    public GTaskCode getDMTaskCode(List<String> businessUnitList, String taskCode, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            cr.add(Restrictions.in("RStatus", "A","I"));
        }
        cr.add(Restrictions.eq("taskCode", taskCode));
        GTaskCode dmTaskCodeRecord = (GTaskCode) cr.uniqueResult();
        if(isNull(dmTaskCodeRecord)){
            return null;
        }
        return dmTaskCodeRecord;
    }
    
    
    public List<GTaskCode> getDMTaskCode(
            List<String> businessUnitList, 
            String taskCode,
            String taskDesc,
            String taskPlanCompletion,
            String appliesToDM,
            String rStatus,
            String appliesToAPQ,
            String header,
            String riskAssesmentRequired,
            String alwScheduleStatImpactApq,
            String appliesToCM) {

        Session session = sessionFactory.getCurrentSession();
//        Session session = sessionFactory.withOptions().interceptor(new DmInterceptor()).openSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
        try {
       // session = sessionFactory.getCurrentSession();
       //session = sessionFactory.withOptions().interceptor(new DmInterceptor()).openSession();
        cr = session.createCriteria(GTaskCode.class);
        if (!StringHelper.isNullorEmpty(taskCode)) {
            if (taskCode.contains("%") || taskCode.contains("_")) {
                cr.add(Restrictions.like("taskCode", taskCode));
            } else {
                cr.add(Restrictions.eq("taskCode", taskCode));
            }
        }
        if (!StringHelper.isNullorEmpty(taskDesc)) {
            if (taskDesc.contains("%") || taskDesc.contains("_")) {
                cr.add(Restrictions.like("taskDesc", taskDesc));
            } else {
                cr.add(Restrictions.eq("taskDesc", taskDesc));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if (!StringHelper.isNullorEmpty(rStatus)) {
            cr.add(Restrictions.eq("RStatus", rStatus));
        }
        if (!StringHelper.isNullorEmpty(taskPlanCompletion)) {
            cr.add(Restrictions.eq("taskPlanCompletion", taskPlanCompletion));
        }
        if (!StringHelper.isNullorEmpty(appliesToDM)) {
            cr.add(Restrictions.eq("appliesToDM", appliesToDM));
        }

        if (!StringHelper.isNullorEmpty((appliesToAPQ))) {
            cr.add(Restrictions.eq("appliesToAPQ", appliesToAPQ));
        }

        if (!StringHelper.isNullorEmpty((header))) {
            cr.add(Restrictions.eq("header", header));
        }

        if (!StringHelper.isNullorEmpty((riskAssesmentRequired))) {
            cr.add(Restrictions.eq("riskAssesmentRequired", riskAssesmentRequired));
        }

        if (!StringHelper.isNullorEmpty((alwScheduleStatImpactApq))) {
            cr.add(Restrictions.eq("alwScheduleStatImpactApq", alwScheduleStatImpactApq));
        }

            if (!StringHelper.isNullorEmpty((appliesToCM))) {
                cr.add(Restrictions.eq("appliesToCM", appliesToCM));
            }

        cr.addOrder(Order.asc("taskCode"));
        }catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        List<GTaskCode> list = cr.list();
        return list;
        
    }

    public List<GTaskCode> getTaskCodeList(String taskCode, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", taskCode));
        return queryList(GTaskCode.class, conditions);
    }
    
    public List<GTaskCode> getDMTaskCodeList() {

        Session session = sessionFactory.withOptions().eventListeners(new CustomSessionEventListener()).openSession();
        //Session session = sessionFactory.withOptions().interceptor(new DmTaskInterceptor()).openSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
//        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GTaskCode> dmTaskCodeList = cr.list();
//        try {
//            Session session = sessionFactory.getCurrentSession();
//           dmTaskCodeList = session.createQuery("from DmTaskCode").list();
//        } catch (Exception ex) {
//            logger.error("Unable to load all fields from the database.", ex);
//        }

        return dmTaskCodeList;
    }
    
    public List<GTaskCode> deleteDmTaskCode(long dmTaskCodePk) throws Exception{
        Transaction tx = null;
        List<GTaskCode> dmTaskCodeList = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            GTaskCode dmTaskCode = session.load(GTaskCode.class, dmTaskCodePk);
            session.delete(dmTaskCode);
            tx.commit();
            dmTaskCodeList = getDMTaskCodeList();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return dmTaskCodeList;
    }
    
    public GTaskCode checkDMTaskCode(String taskCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
        cr.add(Restrictions.eq("taskCode", taskCode));
        GTaskCode dmTaskCodeRecord = (GTaskCode) cr.uniqueResult();
        if(isNull(dmTaskCodeRecord)){
            return null;
        }
        return dmTaskCodeRecord;
    }
    
}
