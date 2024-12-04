// LINT_TAG 9739F82BCC398AE6E9FD0971FD50D4B65400516FC5D8F5071593794FAE79869B
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.TaskPlanDataDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static java.util.Objects.isNull;


@Repository(value = "NonconformanceTaskDAO")
@Transactional
public class NonconformanceTaskDAO extends BaseDAO{
    
    public List<String> getLoginSkillLevels(String businessUnit, String loginId) throws Exception{
        if (businessUnit == null || loginId == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);

        //mob 4/7/16 #32249/32250: These are valid non-expired skill levels now, they were being returned as expired skills before.
        sql.append("SELECT SKILL_LEVEL \n");
        sql.append("FROM G_SKILLS_TO_EMP \n");
        sql.append("WHERE (LOGINID = :loginId) \n");
        sql.append(" AND (BUSINESS_UNIT = :businessUnit) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" AND (DATE_SKILL_OBTAINED IS NOT NULL) \n");
        sql.append(" AND ((DATE_SKILL_EXPIRES IS NULL) \n");
        if(ConnectionStats.SUPPORTED_DATABASES.ORACLE.equals(ConnectionStats.USED_DATABASE)) {
            sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_SKILL_EXPIRES >= CURRENT_DATE)) \n");
            sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_EXTENDED IS NOT NULL) AND (DATE_EXTENDED >= CURRENT_DATE))) \n");
        } else {
            sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_SKILL_EXPIRES >= GETDATE())) \n");
            sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_EXTENDED IS NOT NULL) AND (DATE_EXTENDED >= GETDATE()))) \n");
        
        }
//        sql.append("SELECT SKILL_LEVEL \n");
//        sql.append("FROM G_SKILLS_TO_EMP \n");
//        sql.append("WHERE (LOGINID = :loginId) \n");
//        sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
//        sql.append("AND (R_STATUS = 'A') \n");
//        sql.append(" AND ((DATE_SKILL_OBTAINED IS NULL) \n");
//        sql.append("    OR ((DATE_SKILL_EXPIRES IS NOT NULL) \n");
//        sql.append("        AND (DATE_EXTENDED IS NULL) \n");
//        sql.append("        AND (DATE_SKILL_EXPIRES < CURRENT_DATE)) \n");
//        sql.append("    OR ((DATE_SKILL_EXPIRES IS NOT NULL) \n");
//        sql.append("        AND (DATE_EXTENDED IS NOT NULL) \n");
//        sql.append("        AND (DATE_EXTENDED < CURRENT_DATE))) \n");

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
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
        return response;
    }
    
    public List<TaskPlanDataDTO> getTaskPlanData(List<String> businessUnits, Long ncsn, String ncLetter, List<String> ncLetterList) throws Exception{
        if (businessUnits == null || ncsn == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT NC_TASK_PLAN.TASK_CODE, NC_TASK_PLAN.TASK_DESC, NC_TASK_PLAN.NC_LETTER, ");
        sql.append(" NC_TASK_PLAN.TASK_COMPLETE, NC_TASK_PLAN.COMPLETED_BY, NC_TASK_PLAN.INSPECT_COMPLETE, ");
        sql.append(" NC_TASK_PLAN.ASSIGN_TO, NC_TASK_PLAN.DATE_ACTION_DUE, NC_TASK_PLAN.DATE_EXTENDED, ");
        sql.append(" NC_TASK_PLAN.DATE_COMPLETED, NC_TASK_PLAN.DATE_INSPECTED, NC_TASK_PLAN.INSPECTED_BY, ");
        sql.append(" NC_TASK_PLAN.TASK_PLAN_MTSN, NC_TASK_PLAN.ATTACH_GRP_TASK_PLAN, NC_TASK_PLAN.ATTACH_GRP_RESULT, ");
        sql.append(" NC_TASK_PLAN.TASK_SEQUENCE, NC_TASK_PLAN.SKILL_LEVEL, NC_TASK_PLAN.ESCSN, ");
        sql.append(" NC_TASK_PLAN.IS_RESULT_TEXT_REVISED, NC_TASK_CODE.PREVENT_PRIOR_TASK_EDIT_SEQ, ");
        sql.append(" NC_TASK_CODE.TASK_PLAN_TYPE, NCD.DISPOSITION, GDC.DIS_LONG_DESC, NC_TASK_PLAN.NC_TASK_PLAN_PK, ");
        sql.append(" NC_TASK_PLAN.TPSN, NC_TASK_PLAN.NCSN, NC_TASK_PLAN.RESULT_MTSN, NC_TASK_PLAN.DATE_MODIFIED, NC_TASK_PLAN.EXTENDED_BY, NC_TASK_PLAN.IS_TASK_PLAN_TEXT_REVISED, NC_TASK_PLAN.LAST_ESC_LOGINID, NC_TASK_PLAN.NEXT_ESC_DATE, NC_TASK_PLAN.REVISION, NC_TASK_PLAN.WHO_MODIFIED, NC_TASK_PLAN.BUSINESS_UNIT, NC_TASK_PLAN.LINE_NUMBER, NC_TASK_PLAN.REASON_DATE_EXTENDED \n");
        sql.append("FROM NC_TASK_PLAN \n");
        sql.append("LEFT JOIN NC_TASK_CODE \n");
        sql.append("  ON (NC_TASK_PLAN.TASK_CODE=NC_TASK_CODE.TASK_CODE) \n");
        sql.append("  AND (NC_TASK_CODE.BUSINESS_UNIT IN :businessUnits) \n");
        sql.append("LEFT OUTER JOIN NCLINE_D NCD \n");
        sql.append("  ON (NCD.NCSN = NC_TASK_PLAN.NCSN) \n");
        sql.append("  AND (NCD.NC_LETTER = NC_TASK_PLAN.NC_LETTER) \n");
        sql.append("  AND (NCD.BUSINESS_UNIT = NC_TASK_PLAN.BUSINESS_UNIT) \n");
        sql.append("LEFT OUTER JOIN G_DISP_CODES GDC \n");
        sql.append("  ON (NCD.DISPOSITION = GDC.DIS_CODE) \n");
        sql.append("  AND (NCD.BUSINESS_UNIT = GDC.BUSINESS_UNIT) \n");
        sql.append("WHERE (NC_TASK_PLAN.NCSN = :ncsn) \n");
        sql.append("AND (NC_TASK_PLAN.BUSINESS_UNIT = :businessUnit) \n");
        if(isNull(ncLetterList)){
            if (ncLetter != null){
                sql.append("AND (NC_TASK_PLAN.NC_LETTER = :ncLetter) \n");
            }
        }
        else if(!ncLetterList.isEmpty()){
            sql.append("AND (NC_TASK_PLAN.NC_LETTER IN (:ncLetterList)) \n");
        }

        sql.append("ORDER BY NC_LETTER, TASK_SEQUENCE, TASK_CODE \n");

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        //Add parameters in:
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("businessUnit", businessUnits.get(0));
        query.setParameter("ncsn", ncsn);
        if (ncLetter != null){
            query.setParameter("ncLetter", ncLetter);
        }
        if (ncLetterList != null && !ncLetterList.isEmpty()) {
            query.setParameterList("ncLetterList", ncLetterList);
        }
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<TaskPlanDataDTO> response = new ArrayList();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new TaskPlanDataDTO(queryResponse));
        }
        return response;
    }
    
    public List<TaskPlanDataDTO> getTaskPlanDataForSQM(List<String> businessUnits, Long ncsn, String ncLetter, List<String> ncLetterList, long[] lineNumber) throws Exception{
        if (businessUnits == null || businessUnits.isEmpty()){
            return null;//Malformed input.
        }
        
        String businessUnit = businessUnits.get(0);
        
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT NC_TASK_PLAN.NC_TASK_PLAN_PK, NC_TASK_PLAN.TASK_CODE, NC_TASK_PLAN.TASK_DESC, NC_TASK_PLAN.NC_LETTER, ");
        sql.append(" NC_TASK_PLAN.TASK_COMPLETE, NC_TASK_PLAN.COMPLETED_BY, NC_TASK_PLAN.INSPECT_COMPLETE, ");
        sql.append(" NC_TASK_PLAN.ASSIGN_TO, NC_TASK_PLAN.DATE_ACTION_DUE, NC_TASK_PLAN.DATE_EXTENDED, ");
        sql.append(" NC_TASK_PLAN.DATE_COMPLETED, NC_TASK_PLAN.DATE_INSPECTED, NC_TASK_PLAN.INSPECTED_BY, ");
        sql.append(" NC_TASK_PLAN.TASK_PLAN_MTSN, NC_TASK_PLAN.ATTACH_GRP_TASK_PLAN, NC_TASK_PLAN.ATTACH_GRP_RESULT, ");
        sql.append(" NC_TASK_PLAN.TASK_SEQUENCE, NC_TASK_PLAN.SKILL_LEVEL, NC_TASK_PLAN.ESCSN, ");
        sql.append(" NC_TASK_PLAN.IS_RESULT_TEXT_REVISED, NC_TASK_CODE.PREVENT_PRIOR_TASK_EDIT_SEQ, ");
        sql.append(" NC_TASK_CODE.TASK_PLAN_TYPE, NCD.DISPOSITION, GDC.DIS_LONG_DESC, ");
        sql.append(" NC_TASK_PLAN.TPSN, NC_TASK_PLAN.NCSN, NC_TASK_PLAN.RESULT_MTSN, NC_TASK_PLAN.DATE_MODIFIED, NC_TASK_PLAN.EXTENDED_BY, NC_TASK_PLAN.IS_TASK_PLAN_TEXT_REVISED, NC_TASK_PLAN.LAST_ESC_LOGINID, NC_TASK_PLAN.NEXT_ESC_DATE, NC_TASK_PLAN.REVISION, NC_TASK_PLAN.WHO_MODIFIED, NC_TASK_PLAN.BUSINESS_UNIT, NC_TASK_PLAN.LINE_NUMBER, NC_TASK_PLAN.REASON_DATE_EXTENDED \n");
        sql.append("FROM NC_TASK_PLAN \n");
        sql.append("LEFT JOIN NC_TASK_CODE \n");
        sql.append("  ON (NC_TASK_PLAN.TASK_CODE=NC_TASK_CODE.TASK_CODE) \n");
        sql.append("  AND (NC_TASK_CODE.BUSINESS_UNIT IN (:businessUnitList)) \n");
        sql.append("LEFT OUTER JOIN NCLINE_D NCD \n");
        sql.append("  ON (NCD.NCSN = NC_TASK_PLAN.NCSN) \n");
        sql.append("  AND (NCD.NC_LETTER = NC_TASK_PLAN.NC_LETTER) \n");
        sql.append("  AND (NCD.BUSINESS_UNIT = NC_TASK_PLAN.BUSINESS_UNIT) \n"); 
        sql.append("  AND (NCD.LINE_NUMBER = NC_TASK_PLAN.LINE_NUMBER) \n");
        sql.append("LEFT OUTER JOIN G_DISP_CODES GDC \n");
        sql.append("  ON (NCD.DISPOSITION = GDC.DIS_CODE) \n");
        sql.append("  AND (NCD.BUSINESS_UNIT = GDC.BUSINESS_UNIT) \n");
        sql.append("WHERE (NC_TASK_PLAN.NCSN = :ncsn) \n");
        sql.append("AND (NC_TASK_PLAN.BUSINESS_UNIT = :businessUnit) \n");
        if(isNull(ncLetterList)){
            if (ncLetter != null){
                sql.append("AND (NC_TASK_PLAN.NC_LETTER = :ncLetter) \n");
            }
        }
        else if(ncLetterList != null && !ncLetterList.isEmpty()){
            sql.append("AND ((NC_TASK_PLAN.NC_LETTER = :ncLetter1 AND NC_TASK_PLAN.LINE_NUMBER = :lineNumber1) \n");
            if(ncLetterList.size() > 1){
                sql.append(" OR (NC_TASK_PLAN.NC_LETTER = :ncLetter2 AND NC_TASK_PLAN.LINE_NUMBER = :lineNumber2) ) \n");
            }else{
                sql.append(" ) \n");
            }
        }
        
        sql.append("ORDER BY NC_LETTER, TASK_SEQUENCE, TASK_CODE \n");
        /*sql.append("SELECT NC_TASK_PLAN.TASK_CODE, NC_TASK_PLAN.TASK_DESC, NC_TASK_PLAN.NC_LETTER, NC_TASK_PLAN.TASK_COMPLETE, NC_TASK_PLAN.INSPECT_COMPLETE, NC_TASK_PLAN.ASSIGN_TO, NC_TASK_PLAN.DATE_ACTION_DUE, NC_TASK_PLAN.DATE_EXTENDED, NC_TASK_PLAN.DATE_COMPLETED, NC_TASK_PLAN.DATE_INSPECTED, NC_TASK_PLAN.INSPECTED_BY, NC_TASK_PLAN.TASK_PLAN_MTSN, NC_TASK_PLAN.ATTACH_GRP_TASK_PLAN, NC_TASK_PLAN.ATTACH_GRP_RESULT, NC_TASK_PLAN.TASK_SEQUENCE, NC_TASK_PLAN.SKILL_LEVEL, NC_TASK_PLAN.ESCSN, NC_TASK_PLAN.IS_RESULT_TEXT_REVISED, NC_TASK_CODE.PREVENT_PRIOR_TASK_EDIT_SEQ, NC_TASK_CODE.TASK_PLAN_TYPE, NC_TASK_PLAN.NC_TASK_PLAN_PK, NC_TASK_PLAN.TPSN, NC_TASK_PLAN.NCSN\n");
        sql.append("FROM NC_TASK_PLAN LEFT JOIN NC_TASK_CODE ON (NC_TASK_PLAN.TASK_CODE=NC_TASK_CODE.TASK_CODE) \n");
        sql.append("AND (NC_TASK_CODE.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("WHERE (NC_TASK_PLAN.NCSN = :ncsn) \n");
        sql.append("AND (NC_TASK_PLAN.BUSINESS_UNIT = :businessUnit) \n");
        sql.append("ORDER BY NC_LETTER, TASK_SEQUENCE, TASK_CODE \n");*/
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameterList("businessUnitList", businessUnits);
        query.setParameter("businessUnit", businessUnit);
        if(!(isNull(lineNumber) || lineNumber.length == 0)){
            query.setParameter("lineNumber1", lineNumber[0]);
            if(lineNumber.length > 1){
                query.setParameter("lineNumber2", lineNumber[1]);
            }
        }
        query.setParameter("ncsn", ncsn);
        if (ncLetter != null){
            query.setParameter("ncLetter", ncLetter);
        }
        if(ncLetterList != null && !ncLetterList.isEmpty()){
            query.setParameter("ncLetter1", ncLetterList.get(0));
            if (ncLetterList.size() > 1) {
                query.setParameter("ncLetter2", ncLetterList.get(1));
            }
        }
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<TaskPlanDataDTO> response = new ArrayList();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new TaskPlanDataDTO(queryResponse));
        }
        return response;
    }
    
    public Set getLetterAndLineByTaskPlan(String businessUnit, Long ncsn){
        String sql = 
                "select distinct NC_LETTER,LINE_NUMBER \n" +
                "from NC_TASK_PLAN \n" +
                "where \n" +
                "NCSN = :ncsn and \n" +
                "BUSINESS_UNIT = :businessUnit ORDER BY  NC_LETTER, LINE_NUMBER"; 
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResponse = query.list();
        Set lettersAndLine = new HashSet();
        for(Object[] letter : queryResponse){
            lettersAndLine.add(((String)letter[0])+(String.valueOf(letter[1])));
        }
        return lettersAndLine;
  }
    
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
        NativeQuery query = session.createNativeQuery(sql.toString());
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
    
    public Long getEscsn(String businessUnit, String ncsn){
        if (businessUnit == null || ncsn == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT MAX(ESCSN) as NextESCSN \n");
        sql.append("FROM NC_TASK_PLAN_HIST \n");
        sql.append("WHERE NCSN = :ncsn \n");
        sql.append("AND BUSINESS_UNIT =:businessUnit \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("ncsn", ncsn);
        //Execute query and get response:
        Long response = (Long)query.uniqueResult();
        if (response != null){
            response = response+1;
        } else {
            response = Long.valueOf(1);
        }
        return response;
    }
    
    public int updateTaskPlan(Long ncTaskPlanPk, String isResultTextRevised, String taskComplete, String completedBy, String inspectComplete, String inspectedBy, String whoModified, Boolean updateDateCompleted, Boolean updateDateInspected, long resultMtsn, long attachGrpResult, Boolean modifyDateCompleted, Boolean modifyDateInspected) throws SQLException{
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("UPDATE NC_TASK_PLAN ");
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
        
        sql.append("WHERE NC_TASK_PLAN_PK = :NC_TASK_PLAN_PK");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("IS_TEXT_REVISED", isResultTextRevised);
        query.setParameter("TASK_COMPLETE", taskComplete);
        query.setParameter("COMPLETED_BY", completedBy);
        query.setParameter("INSPECT_COMPLETE", inspectComplete);
        query.setParameter("INSPECTED_BY", inspectedBy);
        Date date = dateUtils.getCurrentUTCDate();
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
        
        query.setParameter("NC_TASK_PLAN_PK", ncTaskPlanPk);
        //Execute query:
        int recordsUpdated = query.executeUpdate();
        if (recordsUpdated > 0) {
            saveTaskPlanHist(ncTaskPlanPk);
        }
        
        return recordsUpdated;
    }
    
    public boolean saveNcTaskPlan(NcTaskPlan ncTaskPlan){
        Transaction tx = null;
        ZNextId zNextIdNonconform = null;
        if(ncTaskPlan.getTpsn()== 0){
            zNextIdNonconform = getNext("NC_TASK_PLAN", ncTaskPlan.getBusinessUnit(), "TPSN");   
            ncTaskPlan.setTpsn(zNextIdNonconform.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            NcTaskPlanHist ncTaskPlanHist = new NcTaskPlanHist();
            BeanUtils.copyProperties(ncTaskPlan, ncTaskPlanHist);
            session.saveOrUpdate(ncTaskPlan); 
            session.save(ncTaskPlanHist);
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
    
    private void saveTaskPlanHist(Long ncTaskPlanPk) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("insert into NC_TASK_PLAN_HIST (TPSN, PARENT_TPSN, " +
                    "NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT, " +
                    "TASK_CODE, TASK_DESC, TASK_PLAN_MTSN, ATTACH_GRP_TASK_PLAN, " +
                    "IS_TASK_PLAN_TEXT_REVISED, TASK_COMPLETE, " +
                    "DATE_COMPLETED, COMPLETED_BY, INSPECT_COMPLETE, " +
                    "DATE_INSPECTED, INSPECTED_BY, REVISION, WHO_MODIFIED, " +
                    "DATE_MODIFIED, TASK_ID, PREDECESSOR_ID, NC_LETTER_ORD, " +
                    "ASSIGN_TO, DATE_ACTION_DUE, DATE_EXTENDED, " +
                    "EXTENDED_BY, NEXT_ESC_DATE, LAST_ESC_LOGINID, " +
                    "TASK_SEQUENCE, RESULT_MTSN, ATTACH_GRP_RESULT, " +
                    "IS_RESULT_TEXT_REVISED, SKILL_LEVEL, ESCSN, " +
                    "NC_TASK_PLAN_PK) ");
        sql.append("select TPSN, PARENT_TPSN, " +
                    "NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT, " +
                    "TASK_CODE, TASK_DESC, TASK_PLAN_MTSN, ATTACH_GRP_TASK_PLAN, " +
                    "IS_TASK_PLAN_TEXT_REVISED, TASK_COMPLETE, " +
                    "DATE_COMPLETED, COMPLETED_BY, INSPECT_COMPLETE, " +
                    "DATE_INSPECTED, INSPECTED_BY, REVISION, WHO_MODIFIED, " +
                    "DATE_MODIFIED, TASK_ID, PREDECESSOR_ID, NC_LETTER_ORD, " +
                    "ASSIGN_TO, DATE_ACTION_DUE, DATE_EXTENDED, " +
                    "EXTENDED_BY, NEXT_ESC_DATE, LAST_ESC_LOGINID, " +
                    "TASK_SEQUENCE, RESULT_MTSN, ATTACH_GRP_RESULT, " +
                    "IS_RESULT_TEXT_REVISED, SKILL_LEVEL, ESCSN, " +
                    "NC_TASK_PLAN_PK ");
        sql.append("from NC_TASK_PLAN ");        
        sql.append("where NC_TASK_PLAN_PK = :NC_TASK_PLAN_PK");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("NC_TASK_PLAN_PK", ncTaskPlanPk);

        query.executeUpdate();       
    }
    
    public Boolean deleteNcTaskPlan(NcTaskPlan ncTaskPlan) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.delete(ncTaskPlan);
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
    
    public Date getDateCompleted(Long ncTaskPlanPk){
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DATE_COMPLETED FROM NC_TASK_PLAN \n");
        sql.append("WHERE NC_TASK_PLAN_PK = ").append(ncTaskPlanPk).append(" \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Execute query:
        return (Timestamp)query.uniqueResult();
    }
    
    public Date getDateInspected(Long ncTaskPlanPk){
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DATE_INSPECTED FROM NC_TASK_PLAN \n");
        sql.append("WHERE NC_TASK_PLAN_PK = ").append(ncTaskPlanPk).append(" \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Execute query:
        return (Timestamp)query.uniqueResult();
    }

    public List<NcTaskPlanHist> getNcTaskPlanHistsFromDb(String businessUnit, long ncsn, List<String> letters, long[] lineNumbers ){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcTaskPlanHist> criteriaQuery = builder.createQuery(NcTaskPlanHist.class);
        Root<NcTaskPlanHist> root = criteriaQuery.from(NcTaskPlanHist.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));

        if(!isNull(letters) && letters.size() > 0){
            if(letters.size() > 1){
                Predicate rest1 = builder.and(
                        builder.equal(root.get("ncLetter"), letters.get(0)),
                        builder.equal(root.get("lineNumber"), lineNumbers[0])
                );
                Predicate rest2 = builder.and(
                        builder.equal(root.get("ncLetter"), letters.get(1)),
                        builder.equal(root.get("lineNumber"), lineNumbers[1])
                );
                predicates.add(builder.or(rest1, rest2));
            }else{
                predicates.add(builder.equal(root.get("ncLetter"), letters.get(0)));
                predicates.add(builder.equal(root.get("lineNumber"), lineNumbers[0]));
            }
        }

        criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        //If there is no letter in list, then return task plan for all letter

        List<NcTaskPlanHist> ncTaskPlanHistList = session.createQuery(criteriaQuery).getResultList();
        return ncTaskPlanHistList;
    }

    public List<NcTaskPlan> getNcTaskPlansFromDb(String businessUnit, long ncsn, List<String> letters, long[] lineNumbers ){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcTaskPlan> criteriaQuery = builder.createQuery(NcTaskPlan.class);
        Root<NcTaskPlan> root = criteriaQuery.from(NcTaskPlan.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        
        if(!isNull(letters) && letters.size() > 0){
            if(letters.size() > 1){
                Predicate rest1 = builder.and(
                        builder.equal(root.get("ncLetter"), letters.get(0)),
                        builder.equal(root.get("lineNumber"), lineNumbers[0])
                );
                Predicate rest2 = builder.and(
                        builder.equal(root.get("ncLetter"), letters.get(1)),
                        builder.equal(root.get("lineNumber"), lineNumbers[1])
                );
                predicates.add(builder.or(rest1, rest2));
            }else{
                predicates.add(builder.equal(root.get("ncLetter"), letters.get(0)));
                predicates.add(builder.equal(root.get("lineNumber"), lineNumbers[0]));
            }
        }
        
        criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        //If there is no letter in list, then return task plan for all letter

        List<NcTaskPlan> ncTaskPlanList = session.createQuery(criteriaQuery).getResultList();
        return ncTaskPlanList;
    }
    
//    public NcTaskPlan getNcTaskPlansFromDb(String businessUnit, Long ncsn, List<String> letters ){
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(NcTaskPlan.class);
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Restrictions.eq("ncsn", ncsn));
//        //If there is no letter in list, then return task plan for all letter
//        if(letters != null){
//            cr.add(Restrictions.in("ncLetter", letters));
//        }
//        List<NcTaskPlan> ncTaskPlanList = cr.list();   
//        return ncTaskPlanList;
//    }
    
    public List<NcTaskCode> getNcTaskCodes(List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<NcTaskCode> ncTaskCodeList = queryList(NcTaskCode.class, conditions, session);
        return ncTaskCodeList;
    }
    
    public List<NcTypeTaskPlanTemplate> getTaskPlanTemplate(String ncType, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));
        List<NcTypeTaskPlanTemplate> ncTaskPlanTemplateList = queryList(NcTypeTaskPlanTemplate.class, conditions, session);
        return ncTaskPlanTemplateList;
    }
    
    public List<NcTypeTaskPlanTemplate> getTaskPlanTemplate(String ncType, String disposition, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));
        if(!StringHelper.isNullorEmpty(disposition)){
            conditions.add(new QueryCondition(ConditionType.EQ, "disposition", disposition));
        }

        List<NcTypeTaskPlanTemplate> ncTaskPlanTemplateList = queryList(NcTypeTaskPlanTemplate.class, conditions, session);
        return ncTaskPlanTemplateList;
    }

    public List<NcTypeTaskPlanTemplate> getTaskPlanTemplate(String ncType, String disposition, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));
        if(!StringHelper.isNullorEmpty(disposition)){
            conditions.add(new QueryCondition(ConditionType.EQ, "disposition", disposition));
        }
        return queryList(NcTypeTaskPlanTemplate.class, conditions, session);
    }
    
    public List<NcTaskPlanTemplateUpper> getTaskPlanTemplateUpper(String templateName, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(!isNull(templateName)){
            conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
        }
        List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList = queryList(NcTaskPlanTemplateUpper.class, conditions, session);
        return ncTaskPlanTemplateUpperList;
    }

    public List<NcTaskPlanTemplateUpper> getTaskPlanTemplateUpper(String templateName, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(!isNull(templateName)){
            conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
        }
        return queryList(NcTaskPlanTemplateUpper.class, conditions, session);
    }
    
    public List<NcTaskPlanTemplateLower> getTaskPlanTemplateLower(long templateUlsn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "templateUlsn", templateUlsn));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "taskSequence"));

        List<NcTaskPlanTemplateLower> ncTaskPlanTemplateLowerList = queryList(NcTaskPlanTemplateLower.class, conditions, orders, session);
        return ncTaskPlanTemplateLowerList;
    }
    
//    public HashSet getLetterByTaskPlan(String businessUnit, Long casn){
//        String sql = 
//                "select distinct NC_LETTER \n" +
//                "from CA_TASK_PLAN \n" +
//                "where \n" +
//                "CASN = :casn and \n" +
//                "BUSINESS_UNIT = :businessUnit"; 
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery query = session.createNativeQuery(sql.toString());
//        query.setParameter("casn", casn);
//        query.setParameter("businessUnit", businessUnit);
//        List<Object[]> queryResponse = query.list();
//        HashSet letters = new HashSet();
//        for(Object letter : queryResponse){
//            letters.add((String)letter);
//        }
//        return letters;
//  }
    
    public List<NcTaskCode> getTaskCodeList(List<String> buList, String RStatus, String taskCode, String taskDesc, String skillLevel) throws Exception{
        if (buList == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(taskCode)){
            if(taskCode.contains("%") || taskCode.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "taskCode", taskCode));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", taskCode));
            }
        }
        if(!StringHelper.isNullorEmpty(taskDesc)){
            if(taskDesc.contains("%") || taskDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "taskDesc", taskDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "taskDesc", taskDesc));
            }
        }
        if(!StringHelper.isNullorEmpty(skillLevel)){
            if(skillLevel.contains("%") || skillLevel.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "skillLevel", skillLevel));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "skillLevel", skillLevel));
            }
        }

        List<NcTaskCode> response = queryList(NcTaskCode.class, conditions, session);
        return response;
    }
    
    public void updateSaveTaskCode(NcTaskCode taskCode, Boolean isNewRecord) throws Exception{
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
    
    public NcTaskCode getTaskCode(List<String> businessUnit, String taskCode) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", taskCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        NcTaskCode response = querySingle(session, NcTaskCode.class, conditions);
        return response;
    }
    public List<NcTypeTaskPlanTemplate> getTaskPlanTemplate(String ncType, List<String> dispositionCodes, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));
        if(dispositionCodes != null && dispositionCodes.size() > 0){
            queryConditionList.add(new QueryCondition(ConditionType.IN, "disposition", dispositionCodes));
        }
        List<NcTypeTaskPlanTemplate> ncTypeTaskPlanTemplates = queryList(NcTypeTaskPlanTemplate.class, queryConditionList,session);
        return ncTypeTaskPlanTemplates;
    }
    
}
