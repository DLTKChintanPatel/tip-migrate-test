//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.TaskPlanDataDTO;
import com.tiptech.tipqadatamodel.dto.UsersApprGrpsDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class NonconformanceTaskDAO extends BaseDAO{
    
    public List<String> getLoginSkillLevels(String businessUnit, String loginId) throws Exception{
        if (businessUnit == null || loginId == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT SKILL_LEVEL \n");
        sql.append("FROM G_SKILLS_TO_EMP \n");
        //sql.append("WHERE (SKILL_LEVEL = :SKILL_LEVEL) \n");
        //sql.append("AND (LOGINID = :loginId) \n");
        sql.append("WHERE (LOGINID = :loginId) \n");
        sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (R_STATUS = 'A') \n");
        sql.append(" AND ((DATE_SKILL_OBTAINED IS NULL) \n");
        sql.append("    OR ((DATE_SKILL_EXPIRES IS NOT NULL) \n");
        sql.append("        AND (DATE_EXTENDED IS NULL) \n");
        sql.append("        AND (DATE_SKILL_EXPIRES < CURRENT_DATE)) \n");
        sql.append("    OR ((DATE_SKILL_EXPIRES IS NOT NULL) \n");
        sql.append("        AND (DATE_EXTENDED IS NOT NULL) \n");
        sql.append("        AND (DATE_EXTENDED < CURRENT_DATE))) \n");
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
        return response;
    }
    
    public List<TaskPlanDataDTO> getTaskPlanData(String businessUnit, String masterBusinessUnit, Long ncsn) throws Exception{
        if (businessUnit == null || masterBusinessUnit == null || ncsn == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT NC_TASK_PLAN.TASK_CODE, NC_TASK_PLAN.TASK_DESC, NC_TASK_PLAN.NC_LETTER, NC_TASK_PLAN.TASK_COMPLETE, NC_TASK_PLAN.INSPECT_COMPLETE, NC_TASK_PLAN.ASSIGN_TO, NC_TASK_PLAN.DATE_ACTION_DUE, NC_TASK_PLAN.DATE_EXTENDED, NC_TASK_PLAN.DATE_COMPLETED, NC_TASK_PLAN.DATE_INSPECTED, NC_TASK_PLAN.INSPECTED_BY, NC_TASK_PLAN.TASK_PLAN_MTSN, NC_TASK_PLAN.ATTACH_GRP_TASK_PLAN, NC_TASK_PLAN.ATTACH_GRP_RESULT, NC_TASK_PLAN.TASK_SEQUENCE, NC_TASK_PLAN.SKILL_LEVEL, NC_TASK_PLAN.ESCSN, NC_TASK_PLAN.IS_RESULT_TEXT_REVISED, NC_TASK_CODE.PREVENT_PRIOR_TASK_EDIT_SEQ, NC_TASK_CODE.TASK_PLAN_TYPE \n");
        sql.append("FROM NC_TASK_PLAN LEFT JOIN NC_TASK_CODE ON (NC_TASK_PLAN.TASK_CODE=NC_TASK_CODE.TASK_CODE) \n");
        sql.append("AND (NC_TASK_CODE.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("WHERE (NC_TASK_PLAN.NCSN = :ncsn) \n");
        sql.append("AND (NC_TASK_PLAN.BUSINESS_UNIT = :businessUnit) \n");
        sql.append("ORDER BY NC_LETTER, TASK_SEQUENCE, TASK_CODE \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("ncsn", ncsn);
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<TaskPlanDataDTO> response = new ArrayList();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new TaskPlanDataDTO(queryResponse));
        }
        return response;
    }
    
    public UsersApprGrpsDTO getUsersApprGrps(String businessUnit, String loginId){
        return null;
    }
}
