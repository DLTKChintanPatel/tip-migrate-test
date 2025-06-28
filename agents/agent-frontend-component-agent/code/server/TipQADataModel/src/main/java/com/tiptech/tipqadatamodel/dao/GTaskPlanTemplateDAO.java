// LINT_TAG 9450C60ECE633E8033070B8446CBF0308C6E4AC0E7516E30F7B612A5BC515BC4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GTaskPlanTemplateLowerDetailsDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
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
@Repository(value = "GTaskPlanTemplateDAO")
@Transactional
public class GTaskPlanTemplateDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(GTaskPlanTemplateDAO.class);
    @Autowired
    private SessionFactory sessionFactory;

    public List<GTaskPlanTemplateUpper> getTaskPlanTemplate(String templateName, String templateDesc, String appliesToDM, String appliesToAPQ, String appliesToCM,
                                                            String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        //Used depricated createCriteria because this table hbm has composit key with Business Unit
        List<QueryCondition> conditions = new ArrayList<>();

        if(!StringHelper.isNullorEmpty(templateName)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "templateName", templateName));
        }

        if(!StringHelper.isNullorEmpty(templateDesc)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "templateDesc", templateDesc));
        }

        if(!StringHelper.isNullorEmpty(appliesToDM)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToDM", appliesToDM));
        }

        if(!StringHelper.isNullorEmpty(appliesToAPQ)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAPQ", appliesToAPQ));
        }

        if (!StringHelper.isNullorEmpty(appliesToCM)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCM", appliesToCM));
        }

        if(!StringHelper.isNullorEmpty(RStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gTaskPlanTemplateUpperId"));
        List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList = queryList(GTaskPlanTemplateUpper.class, conditions, session);

        return gTaskPlanTemplateUpperList;
    }

    public GTaskPlanTemplateLower getGTaskPlanTemplateLowerData(long templateLLSN, String businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "templateLLSN", templateLLSN, "gTaskPlanTemplateLowerId"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits, "gTaskPlanTemplateLowerId"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "taskSequence"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "taskCode"));
        GTaskPlanTemplateLower gTaskPlanTemplateLower = queryList(GTaskPlanTemplateLower.class, conditions, orders, session).get(0);

        return gTaskPlanTemplateLower;
    }

    public Boolean deleteTaskCodeTemplateData(Long templateLLSN, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_TASK_PLAN_TEMPLATE_LOWER \n"
                + "WHERE TEMPLATE_LLSN = :TEMPLATE_LLSN AND BUSINESS_UNIT = :BUSINESS_UNIT");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("TEMPLATE_LLSN", templateLLSN);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        return true;
    }

    public boolean saveOrUpdateGTaskPlanTemplate(GTaskPlanTemplateUpper gTaskPlanTemplateUpper) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            ZNextId gTaskPlanTemplateUpperNext = null;
            if (gTaskPlanTemplateUpper.getTemplateULSN() == 0) {
                gTaskPlanTemplateUpperNext = getNext("G_TASK_PLAN_TEMPLATE_UPPER", gTaskPlanTemplateUpper.getBusinessUnit(), "TEMPLATE_ULSN");
                gTaskPlanTemplateUpper.setTemplateULSN(gTaskPlanTemplateUpperNext.getNextId());
            }
            session.saveOrUpdate(gTaskPlanTemplateUpper);
            if(gTaskPlanTemplateUpper.getGtaskPlanTemplateLower()== null){
                gTaskPlanTemplateUpper.setGtaskPlanTemplateLower(new ArrayList<GTaskPlanTemplateLower>());
            }
            if (gTaskPlanTemplateUpper.getGtaskPlanTemplateLower().size() > 0) {
                for (GTaskPlanTemplateLower gTaskPlanTemplateLower : gTaskPlanTemplateUpper.getGtaskPlanTemplateLower()) {
                    ZNextId gTaskPlanTemplateLowerNext = null;
                    if (gTaskPlanTemplateUpper.getTemplateULSN() == 0) {
                        gTaskPlanTemplateLower.setTemplateULSN(gTaskPlanTemplateUpperNext.getNextId());
                    } else {
                        gTaskPlanTemplateLower.setTemplateULSN(gTaskPlanTemplateUpper.getTemplateULSN());
                    }

                    if (gTaskPlanTemplateLower.getTemplateLLSN() == 0) {
                        gTaskPlanTemplateLowerNext = getNext("G_TASK_PLAN_TEMPLATE_LOWER", gTaskPlanTemplateLower.getBusinessUnit(), "TEMPLATE_LLSN");
                        gTaskPlanTemplateLower.setTemplateLLSN(gTaskPlanTemplateLowerNext.getNextId());
                    }
                    GTaskCode gTaskCode=null;
                        gTaskCode = getDMTaskCode(gTaskPlanTemplateLower.getTaskCode(), gTaskPlanTemplateLower.getBusinessUnit());
                        if(gTaskCode==null){
                        return false;
                        }else{
                           session.saveOrUpdate(gTaskPlanTemplateLower);
                        }
                }
            }
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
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

    public GTaskPlanTemplateUpper getGTaskPlanTemplate(List<String> businessUnitList, String templateName, long templateULSN, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gTaskPlanTemplateUpperId"));
        if (StringUtils.isNotEmpty(rstatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
        GTaskPlanTemplateUpper gTaskPlanTemplateUpper = querySingle(session, GTaskPlanTemplateUpper.class, conditions);
        if (isNull(gTaskPlanTemplateUpper)) {
            return null;
        }
        return gTaskPlanTemplateUpper;
    }

    public GTaskCode getDMTaskCode(String taskCode, String businessUnit) {
        return getDMTaskCode(null, taskCode, businessUnit);
    }
    
     public GTaskCode getDMTaskCode(Session session, String taskCode, String businessUnit) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", taskCode, "gTaskCodeId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "gTaskCodeId"));

        GTaskCode dmTaskCodeRecord = querySingle(session, GTaskCode.class, conditions);
        if(isNull(dmTaskCodeRecord)){
            return null;
        }
        return dmTaskCodeRecord;
    }
     
    public List<GTaskPlanTemplateUpper> getGTaskPlanTemplateUpperList(String templateName, String templateDesc, String appliesToDM, String appliesToAPQ, String rStatus, List<String> businessUnitList, String appliesToCM) {
        
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gTaskPlanTemplateUpperId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));

        if (!StringHelper.isNullorEmpty(templateName)) {
            if (templateName.contains("%") || templateName.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "templateName", templateName));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
            }
        }
        if (!StringHelper.isNullorEmpty(templateDesc)) {
            if (templateDesc.contains("%") || templateDesc.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "templateDesc", templateDesc));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "templateDesc", templateDesc));
            }
        }
        if (!StringHelper.isNullorEmpty(appliesToDM)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToDM", appliesToDM));
        }
        if (!StringHelper.isNullorEmpty(appliesToAPQ)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAPQ", appliesToAPQ));
        }
        if (!StringHelper.isNullorEmpty(appliesToCM)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCM", appliesToCM));
        }
        List<GTaskPlanTemplateUpper> dmTaskPlanList = queryList(GTaskPlanTemplateUpper.class, conditions, session);
        return dmTaskPlanList;
    }
    
    public GTaskCode getUniqueGTaskCode(String taskCode, List<String> businessUnitList, String appliesTo) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gTaskCodeId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if (!StringHelper.isNullorEmpty(appliesTo) && "DM".equals(appliesTo)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToDM", "T"));
        }
        if (!StringHelper.isNullorEmpty(appliesTo) && "APQ".equals(appliesTo)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAPQ", "T"));
        }
        if (!StringHelper.isNullorEmpty(appliesTo) && "CM".equals(appliesTo)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCM", "T"));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", taskCode, "gTaskCodeId"));

        return querySingle(GTaskCode.class, conditions);
    }
    
    public List<GTaskPlanTemplateLowerDetailsDTO> getGTaskPlanTemplateLowerList(long templateULSN, List<String> businessUnitList) {
        return getGTaskPlanTemplateLowerList(templateULSN, null, businessUnitList);
    }
    
    public GTaskPlanTemplateLowerDetailsDTO getSingleGTaskPlanTemplateLower(long templateULSN, String taskCode, List<String> businessUnitList) {
        List<GTaskPlanTemplateLowerDetailsDTO> response = getGTaskPlanTemplateLowerList(templateULSN, taskCode, businessUnitList);
        GTaskPlanTemplateLowerDetailsDTO result = null;
        if(response != null && !response.isEmpty()) {
            result = response.get(0);
        }
        return result;
    }
     
    public List<GTaskPlanTemplateLowerDetailsDTO> getGTaskPlanTemplateLowerList(long templateULSN, String taskCode, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT  G_TASK_PLAN_TEMPLATE_LOWER.TEMPLATE_LLSN,");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.BUSINESS_UNIT,");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.TEMPLATE_ULSN,");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.TASK_CODE,");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.TASK_DESC,");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.TASK_PLAN_MTSN,");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.ATTACH_GRP_TASK_PLAN,");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.WHO_MODIFIED,");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.DATE_MODIFIED,");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.TASK_SEQUENCE,");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.ASSIGN_TO,");
        sql.append(" G_TASK_CODE.TASK_COMPLETION, ");
        sql.append(" G_TASK_CODE.HEADER, ");
        sql.append(" G_TASK_CODE.RISK_ASSESSMENT_REQ, ");
        sql.append(" G_TASK_CODE.TASK_APPROVAL_REQUIRED, ");
        sql.append(" G_TASK_PLAN_TEMPLATE_LOWER.ORIG_BUSINESS_UNIT ");
        sql.append(" FROM G_TASK_PLAN_TEMPLATE_LOWER");
        sql.append(" LEFT JOIN G_TASK_CODE");
        sql.append(" ON  G_TASK_PLAN_TEMPLATE_LOWER.TASK_CODE = G_TASK_CODE.TASK_CODE AND G_TASK_PLAN_TEMPLATE_LOWER.ORIG_BUSINESS_UNIT = G_TASK_CODE.BUSINESS_UNIT");
        sql.append(" WHERE G_TASK_PLAN_TEMPLATE_LOWER.TEMPLATE_ULSN = :templateULSN");
        sql.append(" AND G_TASK_PLAN_TEMPLATE_LOWER.BUSINESS_UNIT IN (:businessUnitList) ");
        
        if(!StringHelper.isNullorEmpty(taskCode)) {
            sql.append("AND ( G_TASK_PLAN_TEMPLATE_LOWER.TASK_CODE = :taskCode)");
        }

        sql.append(" ORDER BY G_TASK_PLAN_TEMPLATE_LOWER.TASK_SEQUENCE");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("templateULSN", templateULSN);
        if(!StringHelper.isNullorEmpty(taskCode)) {
            query.setParameter("taskCode", taskCode);
        }
        
        List<Object[]> queryResult = query.list();
        List<GTaskPlanTemplateLowerDetailsDTO> response = new ArrayList();
        for (Object[] element : queryResult) {
            GTaskPlanTemplateLowerDetailsDTO record = new GTaskPlanTemplateLowerDetailsDTO(element);
            response.add(record);
        }
        return response;
    }

    public List<GTaskPlanTemplateUpper> getGTaskPlanTemplateUpperList(List<String> templateNameList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "templateName", templateNameList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gTaskPlanTemplateUpperId"));
        return queryList(GTaskPlanTemplateUpper.class, conditions, session);
    }

    public List<GTaskPlanTemplateLower> getGTaskPlanTemplateLowerListByUlsn(List<Long> ulsnList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "templateULSN", ulsnList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gTaskPlanTemplateLowerId"));
        return queryList(GTaskPlanTemplateLower.class, conditions, session);
    }

    public void deleteLowerTemplateDataByULSN(Long templateULSN, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" DELETE \n");
        sql.append(" FROM \n");
        sql.append(" 	G_TASK_PLAN_TEMPLATE_LOWER \n");
        sql.append(" WHERE \n");
        sql.append(" 	TEMPLATE_ULSN = :templateULSN \n");
        sql.append(" 	AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("templateULSN", templateULSN);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }
}
