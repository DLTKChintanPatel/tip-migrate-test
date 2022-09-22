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
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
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
        Criteria cr = session.createCriteria(GTaskPlanTemplateUpper.class);

        if(!StringHelper.isNullorEmpty(templateName)) {
            cr.add(Restrictions.like("templateName", templateName));
        }

        if(!StringHelper.isNullorEmpty(templateDesc)) {
            cr.add(Restrictions.like("templateDesc", templateDesc));
        }

        if(!StringHelper.isNullorEmpty(appliesToDM)) {
            cr.add(Restrictions.eq("appliesToDM", appliesToDM));
        }

        if(!StringHelper.isNullorEmpty(appliesToAPQ)) {
            cr.add(Restrictions.eq("appliesToAPQ", appliesToAPQ));
        }

        if (!StringHelper.isNullorEmpty(appliesToCM)) {
            cr.add(Restrictions.eq("appliesToCM", appliesToCM));
        }

        if(!StringHelper.isNullorEmpty(RStatus)) {
            cr.add(Restrictions.eq("RStatus", RStatus));
        }

        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList = cr.list();
        return gTaskPlanTemplateUpperList;
    }

    public List<GTaskPlanTemplateLower> getTaskPlanTemplateLower(long templateUlsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        //Used depricated createCriteria because this table hbm has composit key with Business Unit
        Criteria cr = session.createCriteria(GTaskPlanTemplateLower.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("templateULSN", templateUlsn));
        cr.addOrder(Order.asc("taskSequence"));
        List<GTaskPlanTemplateLower> gTaskPlanTemplateLowerList = cr.list();
        return gTaskPlanTemplateLowerList;
    }

    public GTaskPlanTemplateLower getGTaskPlanTemplateLowerData(long templateLLSN, String businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskPlanTemplateLower.class);
        cr.add(Restrictions.eq("templateLLSN", templateLLSN));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.addOrder(Order.asc("taskSequence"));
        cr.addOrder(Order.asc("taskCode"));
       GTaskPlanTemplateLower gTaskPlanTemplateLower = (GTaskPlanTemplateLower) cr.uniqueResult();
        return gTaskPlanTemplateLower;
    }

    public Boolean deleteTaskCodeTemplateData(Long templateLLSN, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_TASK_PLAN_TEMPLATE_LOWER \n"
                + "WHERE TEMPLATE_LLSN = :TEMPLATE_LLSN AND BUSINESS_UNIT = :BUSINESS_UNIT");
        SQLQuery query = session.createSQLQuery(sb.toString());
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
        Criteria cr = session.createCriteria(GTaskPlanTemplateUpper.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            cr.add(Restrictions.eq("RStatus", rstatus));
        }
        cr.add(Restrictions.eq("templateName", templateName));
        GTaskPlanTemplateUpper gTaskPlanTemplateUpper = (GTaskPlanTemplateUpper) cr.uniqueResult();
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
        Criteria cr = session.createCriteria(GTaskCode.class);
        cr.add(Restrictions.eq("taskCode", taskCode));
         cr.add(Restrictions.eq("businessUnit", businessUnit));

         GTaskCode dmTaskCodeRecord = (GTaskCode) cr.uniqueResult();
        if(isNull(dmTaskCodeRecord)){
            return null;
        }
        return dmTaskCodeRecord;
    }
     
    public List<GTaskPlanTemplateUpper> getGTaskPlanTemplateUpperList(String templateName, String templateDesc, String appliesToDM, String appliesToAPQ, String rStatus, List<String> businessUnitList, String appliesToCM) {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GTaskPlanTemplateUpper.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("RStatus", rStatus));

        if (!StringHelper.isNullorEmpty(templateName)) {
            if (templateName.contains("%") || templateName.contains("_")) {
                ca.add(Restrictions.like("templateName", templateName));
            } else {
                ca.add(Restrictions.eq("templateName", templateName));
            }
        }
        if (!StringHelper.isNullorEmpty(templateDesc)) {
            if (templateDesc.contains("%") || templateDesc.contains("_")) {
                ca.add(Restrictions.like("templateDesc", templateDesc));
            } else {
                ca.add(Restrictions.eq("templateDesc", templateDesc));
            }
        }
        if (!StringHelper.isNullorEmpty(appliesToDM)) {
                ca.add(Restrictions.eq("appliesToDM", appliesToDM));
        }
        if (!StringHelper.isNullorEmpty(appliesToAPQ)) {
            ca.add(Restrictions.eq("appliesToAPQ", appliesToAPQ));
        }
        if (!StringHelper.isNullorEmpty(appliesToCM)) {
            ca.add(Restrictions.eq("appliesToCM", appliesToCM));
        }
        List<GTaskPlanTemplateUpper> dmTaskPlanList = ca.list();
        return dmTaskPlanList;
    }
    
    public GTaskCode getUniqueGTaskCode(String taskCode, List<String> businessUnitList, String appliesTo) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GTaskCode.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("RStatus", "A"));
        if (!StringHelper.isNullorEmpty(appliesTo) && "DM".equals(appliesTo)) {
            ca.add(Restrictions.eq("appliesToDM", "T"));
        }
        if (!StringHelper.isNullorEmpty(appliesTo) && "APQ".equals(appliesTo)) {
            ca.add(Restrictions.eq("appliesToAPQ", "T"));
        }
        if (!StringHelper.isNullorEmpty(appliesTo) && "CM".equals(appliesTo)) {
            ca.add(Restrictions.eq("appliesToCM", "T"));
        }
        ca.add(Restrictions.eq("taskCode", taskCode));

        return (GTaskCode) ca.uniqueResult();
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
        SQLQuery query = session.createSQLQuery(sql.toString());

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
        Criteria ca = session.createCriteria(GTaskPlanTemplateUpper.class);
        ca.add(Restrictions.in("templateName", templateNameList));
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        return ca.list();
    }

    public List<GTaskPlanTemplateLower> getGTaskPlanTemplateLowerListByUlsn(List<Long> ulsnList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GTaskPlanTemplateLower.class);
        ca.add(Restrictions.in("templateULSN", ulsnList));
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        return ca.list();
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
