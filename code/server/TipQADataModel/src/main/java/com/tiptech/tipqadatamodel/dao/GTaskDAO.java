// LINT_TAG C7A29BA7816C0E037A6021AF6305DA62A9DC387FA5D779BBED4C782AA3EF2E89
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GTaskPlan;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

//import com.tiptech.tipqadatamodel.domain.GTaskPlanHist;


@Repository(value = "GTaskDAO")
@Transactional
public class GTaskDAO extends BaseDAO{
    
    public List<String> getUsersApprGrps(String businessUnit, String loginId){
        if (businessUnit == null || loginId == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT APPROVAL_GROUP \n");
        sql.append("FROM G_SEC_TO_APPR_GRP \n");
        sql.append("WHERE (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND SECURITY_GROUP IN ( \n");
        sql.append("    SELECT SECURITY_GROUP \n");
        sql.append("    FROM AC_ID_SECGRP_REL \n");
        sql.append("    WHERE (LOGINID = :loginId) \n");
        sql.append("    AND (BUSINESS_UNIT = :businessUnit)) \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("loginId", loginId);
        //Execute query and get response:
        List<Object> queryResponseList = query.list();
        List<String> response = new ArrayList();
        //Convert query response to return type:
        for (Object queryResponse : queryResponseList) {
            response.add((String)queryResponse);
        }
        response.add(loginId);
        return response;
    }

    public Long getEscsn(String businessUnit, long sn, String moduleType){
        if (businessUnit == null || moduleType == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT MAX(ESCSN) as NextESCSN \n");
        sql.append("FROM G_TASK_PLAN \n");
        sql.append("WHERE SN = :sn AND MODULE_TYPE := moduleType \n");
        sql.append("AND BUSINESS_UNIT =:businessUnit \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("sn", sn);
        query.setParameter("moduleType", moduleType);
        //Execute query and get response:
        Long response = (Long)query.uniqueResult();
        if (response != null){
            response = response+1;
        } else {
            response = Long.valueOf(1);
        }
        return response;
    }
    
    public int updateTaskPlan(Long gTaskPlanPk, String isResultTextRevised, String taskComplete, String completedBy, String inspectComplete, String inspectedBy, String whoModified, Boolean updateDateCompleted, Boolean updateDateInspected, long resultMtsn, long attachGrpResult, Boolean modifyDateCompleted, Boolean modifyDateInspected) throws SQLException{
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("UPDATE G_TASK_PLAN ");
        sql.append("SET IS_RESULT_TEXT_REVISED = :IS_TEXT_REVISED, ");
        sql.append("REVISION = REVISION + 1, TASK_COMPLETE = :TASK_COMPLETE, ");
        sql.append("COMPLETED_BY = :COMPLETED_BY,  ");
        sql.append("INSPECT_COMPLETE = :INSPECT_COMPLETE, ");
        sql.append("INSPECTED_BY = :INSPECTED_BY, ");
        sql.append("WHO_MODIFIED = :WHO_MODIFIED, ");
        sql.append("DATE_MODIFIED = :DATE_MODIFIED ");
        if("T".equals(isResultTextRevised)){
            sql.append(", RESULT_MTSN = :RESULT_MTSN ");
        }  
        //mwi 4/11/2016 32251 - added modifyDateCompleted.  If we didn't updateRelation the field, but it is checked,
        //we don't want to modify the saved date.                 
        if (updateDateCompleted && modifyDateCompleted){
            sql.append(", DATE_COMPLETED = :DATE_COMPLETED ");
        } else {
            if(modifyDateCompleted){
                sql.append(", DATE_COMPLETED = null ");
            }    
        }
        //mwi 4/11/2016 32251 - added modifyDateInspected.  If we didn't updateRelation the field, but it is checked,
        //we don't want to modify the saved date. 
        if (updateDateInspected && modifyDateInspected){
            sql.append(", DATE_INSPECTED = :DATE_INSPECTED ");
        } else {
            if(modifyDateInspected){
                sql.append(", DATE_INSPECTED = null ");    
            }
        }
        
        sql.append(", ATTACH_GRP_RESULT = :ATTACH_GRP_RESULT ");
        
        sql.append("WHERE G_TASK_PLAN_PK = :G_TASK_PLAN_PK");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("IS_TEXT_REVISED", isResultTextRevised);
        query.setParameter("TASK_COMPLETE", taskComplete);
        query.setParameter("COMPLETED_BY", completedBy);
        query.setParameter("INSPECT_COMPLETE", inspectComplete);
        query.setParameter("INSPECTED_BY", inspectedBy);
        Date date = dateUtils.getCurrentDBDate();
        query.setParameter("WHO_MODIFIED", whoModified); 
        query.setParameter("DATE_MODIFIED", date);
        if("T".equals(isResultTextRevised)){
            query.setParameter("RESULT_MTSN", resultMtsn);
        }
        //mwi 4/11/2016 32251 - added modifyDateCompleted.  If we didn't updateRelation the field, but it is checked,
        //we don't want to modify the saved date.
        if (updateDateCompleted && modifyDateCompleted){
            query.setParameter("DATE_COMPLETED", date);
        }
        //mwi 4/11/2016 32251 - added modifyDateInspected.  If we didn't updateRelation the field, but it is checked,
        //we don't want to modify the saved date. 
        if (updateDateInspected && modifyDateInspected){
            query.setParameter("DATE_INSPECTED", date);
        }

        query.setParameter("ATTACH_GRP_RESULT", attachGrpResult);
        
        query.setParameter("G_TASK_PLAN_PK", gTaskPlanPk);
        //Execute query:
        int recordsUpdated = query.executeUpdate();
        if (recordsUpdated > 0) {
//            saveTaskPlanHist(gTaskPlanPk);
        }
        
        return recordsUpdated;
    }
    
    public boolean saveGTaskPlan(GTaskPlan gTaskPlan){
        Transaction tx = null;
        ZNextId zNextIdNonconform = null;
        if(gTaskPlan.getTpsn()== 0){
            zNextIdNonconform = getNext("G_TASK_PLAN", gTaskPlan.getBusinessUnit(), "TPSN");   
            gTaskPlan.setTpsn(zNextIdNonconform.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
//            GTaskPlanHist gTaskPlanHist = new GTaskPlanHist();
//            BeanUtils.copyProperties(gTaskPlan, gTaskPlanHist);
            session.saveOrUpdate(gTaskPlan); 
//            session.save(gTaskPlanHist);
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
    
//    private void saveTaskPlanHist(Long gTaskPlanPk) {
//        StringBuilder sql = new StringBuilder(2048);
//        sql.append("insert into G_TASK_PLAN_HIST (TPSN, PARENT_TPSN, " +
//                    "NCSN, G_LETTER, LINE_NUMBER, BUSINESS_UNIT, " +
//                    "TASK_CODE, TASK_DESC, TASK_PLAN_MTSN, ATTACH_GRP_TASK_PLAN, " +
//                    "IS_TASK_PLAN_TEXT_REVISED, TASK_COMPLETE, " +
//                    "DATE_COMPLETED, COMPLETED_BY, INSPECT_COMPLETE, " +
//                    "DATE_INSPECTED, INSPECTED_BY, REVISION, WHO_MODIFIED, " +
//                    "DATE_MODIFIED, TASK_ID, PREDECESSOR_ID, G_LETTER_ORD, " +
//                    "ASSIGN_TO, DATE_ACTION_DUE, DATE_EXTENDED, " +
//                    "EXTENDED_BY, NEXT_ESC_DATE, LAST_ESC_LOGINID, " +
//                    "TASK_SEQUENCE, RESULT_MTSN, ATTACH_GRP_RESULT, " +
//                    "IS_RESULT_TEXT_REVISED, SKILL_LEVEL, ESCSN, " +
//                    "G_TASK_PLAN_PK) ");
//        sql.append("select TPSN, PARENT_TPSN, " +
//                    "NCSN, G_LETTER, LINE_NUMBER, BUSINESS_UNIT, " +
//                    "TASK_CODE, TASK_DESC, TASK_PLAN_MTSN, ATTACH_GRP_TASK_PLAN, " +
//                    "IS_TASK_PLAN_TEXT_REVISED, TASK_COMPLETE, " +
//                    "DATE_COMPLETED, COMPLETED_BY, INSPECT_COMPLETE, " +
//                    "DATE_INSPECTED, INSPECTED_BY, REVISION, WHO_MODIFIED, " +
//                    "DATE_MODIFIED, TASK_ID, PREDECESSOR_ID, G_LETTER_ORD, " +
//                    "ASSIGN_TO, DATE_ACTION_DUE, DATE_EXTENDED, " +
//                    "EXTENDED_BY, NEXT_ESC_DATE, LAST_ESC_LOGINID, " +
//                    "TASK_SEQUENCE, RESULT_MTSN, ATTACH_GRP_RESULT, " +
//                    "IS_RESULT_TEXT_REVISED, SKILL_LEVEL, ESCSN, " +
//                    "G_TASK_PLAN_PK ");
//        sql.append("from G_TASK_PLAN ");        
//        sql.append("where G_TASK_PLAN_PK = :G_TASK_PLAN_PK");
//        //Get current session and create query:
//        Session session = sessionFactory.getCurrentSession();
//        SQLQuery query = session.createSQLQuery(sql.toString());
//        
//        query.setParameter("G_TASK_PLAN_PK", gTaskPlanPk);
//
//        query.executeUpdate();       
//    }
    
    public Boolean deleteGTaskPlan(GTaskPlan gTaskPlan) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.delete(gTaskPlan);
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
    
    public Date getDateCompleted(long tpsn, String businessUnit){
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DATE_COMPLETED FROM G_TASK_PLAN \n");
        sql.append("WHERE TPSN = :tpsn AND BUSINESS_UNIT = :businessUnit");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("tpsn", tpsn);
        query.setParameter("businessUnit", businessUnit);
        //Execute query:
        return (Timestamp)query.uniqueResult();
    }
    
    public Date getDateInspected(long tpsn, String businessUnit){
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DATE_INSPECTED FROM G_TASK_PLAN \n");
        sql.append("WHERE TPSN = :tpsn AND BUSINESS_UNIT = :businessUnit");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("tpsn", tpsn);
        query.setParameter("businessUnit", businessUnit);
        //Execute query:
        return (Timestamp)query.uniqueResult();
    }
    
    public List<GTaskPlan> getGTaskPlansFromDb(List<String> businessUnits, long sn, String moduleType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskPlan.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("sn", sn));
        cr.addOrder(Order.asc("taskSequence"));
        cr.addOrder(Order.asc("taskCode"));
        //cr.add(Restrictions.eq("moduleType", moduleType));
        
        //If there is no letter in list, then return task plan for all letter

        List<GTaskPlan> gTaskPlanList = cr.list();   
        return gTaskPlanList;
    }
    
//    public GTaskPlan getGTaskPlansFromDb(String businessUnit, Long gsn, List<String> letters ){
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GTaskPlan.class);
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Restrictions.eq("ncsn", gsn));
//        //If there is no letter in list, then return task plan for all letter
//        if(letters != null){
//            cr.add(Restrictions.in("ncLetter", letters));
//        }
//        List<GTaskPlan> gTaskPlanList = cr.list();   
//        return gTaskPlanList;
//    }
    
    public List<GTaskCode> getGTaskCodes(List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GTaskCode> gTaskCodeList = cr.list();   
        return gTaskCodeList;
    }
    
    public List<GTaskPlanTemplateUpper> getTaskPlanTemplate(String moduleType, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskPlanTemplateUpper.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if(!isNull(moduleType) && "DM".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToDM", "T"));
        }
        List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList = cr.list();   
        return gTaskPlanTemplateUpperList;
    }

    public List<GTaskPlanTemplateUpper> getTaskPlanTemplateUpper(String templateName, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskPlanTemplateUpper.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if(!isNull(templateName)){
            cr.add(Restrictions.eq("templateName", templateName));
        }
        List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList = cr.list();   
        return gTaskPlanTemplateUpperList;
    }
    
    public List<GTaskPlanTemplateLower> getTaskPlanTemplateLower(long templateUlsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskPlanTemplateLower.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("templateULSN", templateUlsn));
        cr.addOrder(Order.asc("taskSequence"));
        List<GTaskPlanTemplateLower> gTaskPlanTemplateLowerList = cr.list();   
        return gTaskPlanTemplateLowerList;
    }
    
//    public HashSet getLetterByTaskPlan(String businessUnit, Long casn){
//        String sql = 
//                "select distinct G_LETTER \n" +
//                "from CA_TASK_PLAN \n" +
//                "where \n" +
//                "CASN = :casn and \n" +
//                "BUSINESS_UNIT = :businessUnit"; 
//        Session session = sessionFactory.getCurrentSession();
//        SQLQuery query = session.createSQLQuery(sql.toString());
//        query.setParameter("casn", casn);
//        query.setParameter("businessUnit", businessUnit);
//        List<Object[]> queryResponse = query.list();
//        HashSet letters = new HashSet();
//        for(Object letter : queryResponse){
//            letters.add((String)letter);
//        }
//        return letters;
//  }
    
    public List<GTaskCode> getTaskCodeList(List<String> buList, String RStatus, String taskCode, String taskDesc) throws Exception{
        if (buList == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
        cr.add(Restrictions.in("businessUnit", buList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(taskCode)){
            if(taskCode.contains("%") || taskCode.contains("_")){
                cr.add(Restrictions.like("taskCode", taskCode));
            }else{
                cr.add(Restrictions.eq("taskCode", taskCode));
            }
        }
        if(!StringHelper.isNullorEmpty(taskDesc)){
            if(taskDesc.contains("%") || taskDesc.contains("_")){
                cr.add(Restrictions.like("taskDesc", taskDesc));
            }else{
                cr.add(Restrictions.eq("taskDesc", taskDesc));
            }
        }
        List<GTaskCode> response = cr.list();  
        return response;
    }
    
    public void updateSaveTaskCode(GTaskCode taskCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                taskCode.setRStatus("A");
                session.save(taskCode);
            }
            else{
                session.update(taskCode);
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
    
    public GTaskCode getTaskCode(List<String> businessUnit, String taskCode) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GTaskCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.add(Restrictions.eq("taskCode", taskCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        GTaskCode response = (GTaskCode) cr.uniqueResult();  
        return response;
    }
    
}
