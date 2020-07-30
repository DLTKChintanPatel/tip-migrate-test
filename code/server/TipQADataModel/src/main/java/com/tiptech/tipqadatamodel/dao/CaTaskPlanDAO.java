// LINT_TAG 64FB71B46B3BE9008202A1A6205808EAB2B9E06A06F763A96DDF4A4F78792779
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateLowerDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateUpperDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeTaskPlanTemplateDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import static java.util.Objects.isNull;
import java.util.Set;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;

/**
 *
 * @author Anand
 */
@Repository(value = "CaTaskPlanDAO")
@Transactional
public class CaTaskPlanDAO extends BaseDAO{
    
    public List<CaTaskPlan> getCaTaskPlans(String businessUnit, Long casn,List<String> letters ){
        Session session = sessionFactory.getCurrentSession();
        return getCaTaskPlans(session, businessUnit, casn, letters);
    }
    
    public List<CaTaskPlan> getCaTaskPlans(Session session, String businessUnit, Long casn,List<String> letters ){
        Criteria ca = session.createCriteria(CaTaskPlan.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("casn", casn));
        //If there is no letter in list, then return task plan for all letter
        if(letters != null){
            ca.add(Restrictions.in("caLetter", letters));
        }
        List<CaTaskPlan> CaTaskPlan = ca.list();   
        return CaTaskPlan;
    }
     
    public Set getLetterByTaskPlan(String businessUnit, Long casn){
        String sql = 
                "select distinct CA_LETTER \n" +
                "from CA_TASK_PLAN \n" +
                "where \n" +
                "CASN = :casn and \n" +
                "BUSINESS_UNIT = :businessUnit"; 
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("casn", casn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResponse = query.list();
        Set letters = new HashSet();
        for(Object letter : queryResponse){
            letters.add((String)letter);
        }
        return letters;
  }
    
    public List<CaTaskPlanTemplateLowerDTO> getTaskPlanTemplateLower(long ULSN, String businessUnit){      
        String sql = 
                "SELECT CA_TASK_PLAN_TEMPLATE_LOWER.* \n" +
                "FROM CA_TASK_PLAN_TEMPLATE_LOWER \n" +
                "WHERE \n" +
                "   CA_TASK_PLAN_TEMPLATE_LOWER.TEMPLATE_ULSN =:ULSN \n" +
                "   AND (CA_TASK_PLAN_TEMPLATE_LOWER.BUSINESS_UNIT = :businessUnit) \n" +
                "ORDER BY CA_TASK_PLAN_TEMPLATE_LOWER.TASK_SEQUENCE, CA_TASK_PLAN_TEMPLATE_LOWER.CORRECT_CODE";
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("ULSN", ULSN);
        query.setParameter("businessUnit", businessUnit);
        List<CaTaskPlanTemplateLowerDTO> response = new ArrayList<>();
        List<Object[]> queryResponse = query.list();
        for(Object item[] : queryResponse){
            CaTaskPlanTemplateLowerDTO task = new CaTaskPlanTemplateLowerDTO();
            task.setTemplateLlsn(Long.valueOf(((Number)item[0]).toString()));
            task.setBusinessUnit((String)item[1]);
            task.setTemplateUlsn(Long.valueOf(((Number)item[2]).toString()));
            task.setCorrectCode((String)item[3]);
            task.setCorrectLongDesc((String)item[4]);
            task.setTaskPlanMtsn(!isNull(item[5]) ? Long.valueOf(((Number)item[5]).toString()) : null);
            task.setAttachGrpTaskPlan(!isNull(item[6]) ? Long.valueOf(((Number)item[6]).toString()) : 0);
            task.setWhoModified((String)item[7]);
            task.setDateModified((Date)item[8]);
            task.setTaskSequence(!isNull(item[9]) ? Long.valueOf(((Number)item[9]).toString()) : null);
//            task.setAssignedTo((String)item[10]);
            task.setAssignTo((String)item[10]);
            response.add(task);
        }
        
        return response;  
    }
    
    public List<CaTaskPlanTemplateUpperDTO> getTaskPlanTemplateUpper(String templateName, List<String> businessUnits){
        StringBuilder sql = new StringBuilder(512);
        sql.append(
                "SELECT CA_TASK_PLAN_TEMPLATE_UPPER.* \n" +
                "FROM CA_TASK_PLAN_TEMPLATE_UPPER \n" +
                "WHERE \n" +
                "   CA_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT IN (:businessUnits) \n");
                if(templateName!=null){
                  sql.append(" AND CA_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME =:templateName ");  
                }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if(templateName!=null){
            query.setParameter("templateName", templateName);
        }
        query.setParameterList("businessUnits", businessUnits);
        List<Object[]> queryResponse = query.list();
        List<CaTaskPlanTemplateUpperDTO> response = new ArrayList<>();
        
        for(Object item[] : queryResponse){
                CaTaskPlanTemplateUpperDTO task = new CaTaskPlanTemplateUpperDTO();
                task.setTemplateUlsn(Long.valueOf(((Number)item[0]).toString()));
                task.setTemplateName((String)item[1]);
                task.setTemplateDesc((String)item[2]);
                task.setBusinessUnit((String)item[3]);
                task.setWhoModified((String)item[4]);
                task.setDateModified((Date)item[5]);
                response.add(task);
            }
        
        return response;
    }
    
    public List<CaTaskPlanTemplateUpperDTO> getTaskPlanTemplateUpper(String templateName, String templateDesc, List<String> businessUnits){
        StringBuilder sql = new StringBuilder(512);
        sql.append(
                "SELECT CA_TASK_PLAN_TEMPLATE_UPPER.* \n" +
                "FROM CA_TASK_PLAN_TEMPLATE_UPPER \n" +
                "WHERE \n" +
                "   CA_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT IN (:businessUnits) \n");

        if (!isNullorEmpty(templateName)) {
            if(templateName.contains("%") || templateName.contains("_")) {
                sql.append(" AND CA_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME LIKE :templateName ");
            } else {
                sql.append(" AND CA_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_NAME = :templateName ");
            }
        }

        if (!isNullorEmpty(templateDesc)) {
            if(templateDesc.contains("%") || templateDesc.contains("_")) {
                sql.append(" AND CA_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_DESC LIKE :templateDesc ");
            } else {
                sql.append(" AND CA_TASK_PLAN_TEMPLATE_UPPER.TEMPLATE_DESC = :templateDesc ");
            }
        }
        sql.append(" ORDER BY TEMPLATE_NAME ASC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if(!isNullorEmpty(templateName)){
            query.setParameter("templateName", templateName);
        }if(!isNullorEmpty(templateDesc)){
            query.setParameter("templateDesc", templateDesc);
        }
        query.setParameterList("businessUnits", businessUnits);
        List<Object[]> queryResponse = query.list();
        List<CaTaskPlanTemplateUpperDTO> response = new ArrayList<>();
        
        for(Object item[] : queryResponse){
                CaTaskPlanTemplateUpperDTO task = new CaTaskPlanTemplateUpperDTO();
                task.setTemplateUlsn(Long.valueOf(((Number)item[0]).toString()));
                task.setTemplateName((String)item[1]);
                task.setTemplateDesc((String)item[2]);
                task.setBusinessUnit((String)item[3]);
                task.setWhoModified((String)item[4]);
                task.setDateModified((Date)item[5]);
                response.add(task);
            }
        
        return response;
    }
    
    public List<CaTypeTaskPlanTemplateDTO> getTypeTaskPlanTemplate(String caType, List<String> businessUnits){
        List<CaTypeTaskPlanTemplateDTO> response = new ArrayList<>(); 
        String sql = 
                " SELECT CA_TYPE_TASK_PLAN_TEMPLATE.* \n" +
                " FROM CA_TYPE_TASK_PLAN_TEMPLATE \n" +
                " Where \n" +
                "   (CA_TYPE_TASK_PLAN_TEMPLATE.CA_TYPE = :caType) AND \n" +
                "   (CA_TYPE_TASK_PLAN_TEMPLATE.BUSINESS_UNIT IN (:businessUnits)) ";
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("caType", caType);
        query.setParameter("businessUnits", businessUnits); 
        List<Object[]> queryResponse1 = query.list();
        
        if(!isNull(queryResponse1) && !queryResponse1.isEmpty()){
            for(Object item[] : queryResponse1){
                CaTypeTaskPlanTemplateDTO task = new CaTypeTaskPlanTemplateDTO();
                task.setCaType((String)item[0]);
                task.setTemplateName((String)item[1]);
                task.setBusinessUnit((String)item[2]);
                response.add(task);
            }
        }
        else{
            String sql2 = 
                    " SELECT CA_TASK_PLAN_TEMPLATE_UPPER.* \n" +
                    " FROM CA_TASK_PLAN_TEMPLATE_UPPER \n" +
                    " Where \n" +
                    "   (CA_TASK_PLAN_TEMPLATE_UPPER.BUSINESS_UNIT IN (:businessUnits)) ";

            NativeQuery query2 = session.createNativeQuery(sql2);
            query2.setParameter("businessUnits", businessUnits); 
            List<Object[]> queryResponse2 = query2.list();
            for(Object item[] : queryResponse2){
                CaTypeTaskPlanTemplateDTO task = new CaTypeTaskPlanTemplateDTO();
                task.setTemplateName((String)item[1]);
                task.setBusinessUnit((String)item[3]);
                response.add(task);
            }
        }
        return response;  
    }
    
    public Boolean deleteTaskPlan(CaTaskPlan caTaskPlan) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.delete(caTaskPlan);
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
    
     public Boolean saveTaskPlan(CaTaskPlan caTaskPlan) throws Exception{
        Transaction tx = null;
        ZNextId zNextIdNonconform = null;
        if(caTaskPlan.getTpsn()== 0){
            zNextIdNonconform = getNext("CA_TASK_PLAN", caTaskPlan.getBusinessUnit(), "TPSN");   
            caTaskPlan.setTpsn(zNextIdNonconform.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            CaTaskPlanHist caTaskPlanHist = new CaTaskPlanHist();
            BeanUtils.copyProperties(caTaskPlan, caTaskPlanHist);
            session.saveOrUpdate(caTaskPlan); 
            session.save(caTaskPlanHist);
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

    public List<CaTaskPlan> getCaTaskPlanList(String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<CaTaskPlan> response = queryList(CaTaskPlan.class, conditions);
        return response;
    }
         
}
