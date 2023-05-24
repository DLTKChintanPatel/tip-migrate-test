// LINT_TAG 82D70C47C43CD7D34E0F3A999F7CB59A2AA6F0DC9F6C0F8CC1C31323ECAE0F88
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GTaskPlan;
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
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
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
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gTaskCodeId"));
        if (StringUtils.isNotEmpty(rstatus)) {
            List<String> status = new ArrayList<>();
            status.add("A");
            status.add( "I");
            conditions.add(new QueryCondition(ConditionType.IN, "RStatus", status));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", taskCode, "gTaskCodeId"));
        GTaskCode dmTaskCodeRecord = querySingle(GTaskCode.class, conditions);
        if(isNull(dmTaskCodeRecord)){
            return null;
        }
        return dmTaskCodeRecord;
    }
    
    
    public List<GTaskCode> getDMTaskCode(
            List<String> businessUnit,
            String taskCode,
            String taskDesc,
            String taskPlanCompletion,
            String appliesToDM,
            String rStatus,
            String appliesToAPQ,
            String header,
            String riskAssesmentRequired,
            String alwScheduleStatImpactApq,
            String appliesToCM,
            String taskApprovalRequired) {

        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        try {
       // session = sessionFactory.getCurrentSession();
       //session = sessionFactory.withOptions().interceptor(new DmInterceptor()).openSession();
        if (!StringHelper.isNullorEmpty(taskCode)) {
            if (taskCode.contains("%") || taskCode.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "taskCode", taskCode, "gTaskCodeId"));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", taskCode, "gTaskCodeId"));
            }
        }
        if (!StringHelper.isNullorEmpty(taskDesc)) {
            if (taskDesc.contains("%") || taskDesc.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "taskDesc", taskDesc));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "taskDesc", taskDesc));
            }
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit, "gTaskCodeId"));

        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        if (!StringHelper.isNullorEmpty(taskPlanCompletion)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "taskPlanCompletion", taskPlanCompletion));
        }
        if (!StringHelper.isNullorEmpty(appliesToDM)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToDM", appliesToDM));
        }

        if (!StringHelper.isNullorEmpty((appliesToAPQ))) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAPQ", appliesToAPQ));
        }

        if (!StringHelper.isNullorEmpty((header))) {
            conditions.add(new QueryCondition(ConditionType.EQ, "header", header));
        }

        if (!StringHelper.isNullorEmpty((riskAssesmentRequired))) {
            conditions.add(new QueryCondition(ConditionType.EQ, "riskAssesmentRequired", riskAssesmentRequired));
        }

        if (!StringHelper.isNullorEmpty((alwScheduleStatImpactApq))) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alwScheduleStatImpactApq", alwScheduleStatImpactApq));
        }

        if (!StringHelper.isNullorEmpty((taskApprovalRequired))) {
            conditions.add(new QueryCondition(ConditionType.EQ, "taskApprovalRequired", taskApprovalRequired));
        }

        if (!StringHelper.isNullorEmpty((appliesToCM))) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCM", appliesToCM));
        }

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "taskCode", "gTaskCodeId"));
        }catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return queryList(GTaskCode.class, conditions, orders);
        
    }
    
    public List<GTaskCode> getDMTaskCodeList() {
        List<QueryCondition> conditions = new ArrayList<>();
        return queryList(GTaskCode.class, conditions);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", taskCode, "gTaskCodeId"));
        GTaskCode dmTaskCodeRecord = querySingle(GTaskCode.class, conditions);
        if(isNull(dmTaskCodeRecord)){
            return null;
        }
        return dmTaskCodeRecord;
    }

    public List<GTaskPlan> dmTaskPlanList(long sn, List<String> buList) {
        StringBuilder sb = new StringBuilder(2048);

        sb.append(" SELECT G_TASK_PLAN.SN, G_TASK_PLAN.TASK_CODE, G_TASK_PLAN.TASK_DESC, G_TASK_PLAN.ASSIGN_TO, \n");
        sb.append(" G_TASK_PLAN.DATE_ACTION_DUE, G_TASK_PLAN.DATE_EXTENDED, G_TASK_PLAN.EXTENDED_BY, \n ");
        sb.append(" G_TASK_PLAN.DATE_VERIFIED, G_TASK_PLAN.VERIFIED_BY, G_TASK_PLAN.WHO_MODIFIED, \n ");
        sb.append(" G_TASK_CODE.TASK_COMPLETION \n ");
        sb.append(" FROM G_TASK_PLAN \n ");
        sb.append(" LEFT JOIN G_TASK_CODE  \n ");
        sb.append(" ON G_TASK_CODE.TASK_CODE = G_TASK_PLAN.TASK_CODE AND G_TASK_CODE.BUSINESS_UNIT = G_TASK_PLAN.BUSINESS_UNIT  \n ");
        sb.append(" WHERE G_TASK_PLAN.BUSINESS_UNIT IN (:businessUnitList)  \n ");
        sb.append("  AND G_TASK_PLAN.SN = :sn \n ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameterList("businessUnitList", buList);
        query.setParameter("sn", sn);

        List<Object[]> queryResult = query.list();
        List<GTaskPlan> response = new ArrayList<>();
        for (Object[] element : queryResult) {
            GTaskPlan taskPlan = new GTaskPlan();
            taskPlan.setSn((element[0] != null) ? ((BigDecimal) element[0]).longValue() : 0);
            taskPlan.setTaskCode((String) element[1]);
            taskPlan.setTaskDesc((String) element[2]);
            taskPlan.setAssignTo((String) element[3]);
            taskPlan.setDateActionDue((Date) element[4]);
            taskPlan.setDateExtended((Date) element[5]);
            taskPlan.setExtendedBy((String) element[6]);
            taskPlan.setDateVerified((Date) element[7]);
            taskPlan.setVerifiedBy((String) element[8]);
            taskPlan.setWhoModified((String) element[9]);
            taskPlan.setTaskCompletion((String) element[10]);
            response.add(taskPlan);
        }
        return response;
    }
    
}
