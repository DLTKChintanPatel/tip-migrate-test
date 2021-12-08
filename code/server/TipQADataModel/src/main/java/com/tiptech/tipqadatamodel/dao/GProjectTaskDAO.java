// LINT_TAG 2E29CA87BC00241F5A9394F7207044947DEC5E9472C296B4EEE2FEBE08377E81
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GProjectTask;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */
@Repository(value = "GProjectTaskDAO")
@Transactional
public class GProjectTaskDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(GProjectTaskDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    public GProject getProject(String businessUnit, String projectName, String rStatus){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "project", projectName));
        if (!isNull(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        }

        return querySingle(GProject.class, conditions);
    }
    
    public List<GProjectTask> getProjects(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProjectTask.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("transType", "A"));
        List<GProjectTask> response = (List<GProjectTask>) cr.list();
        return response;
    }

    
    private void validateProject(GProjectTask project, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {                
       
        project.setrStatus(project.validate("BUSINESS_UNIT", project.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("PROJECT", project.getProject(), 50, true, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("R_STATUS", project.getrStatus(), 1, false, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("WHO_MODIFIED", project.getWhoModified(), 8, false, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("TASK_NUMBER", project.getTaskNumber(), 30, true, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("TASK_NAME", project.getTaskName(), 60, true, logId, agentInfo, agentLog));
    }

    public Boolean saveProject(GProjectTask project, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        try {
            validateProject(project, logId, agentInfo);
            if (project.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(project);
                }
                else{
                    session.update(project);
                }

                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, 
                        "Saved project: ");
            }
            response = true;
        } 
        catch (Exception e) {
            project.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "Saved project: " + "; Exception: " + e.getMessage(), stackTrace);
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
        return response;
    }

    public List<GProject> getProjectList(String businessUnit, List<Long> projectIdList){
        List<GProject> projectList = new ArrayList<>();
        if(projectIdList.size() == 0) {
            return projectList;
        }

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GProject> criteria = builder.createQuery(GProject.class);
        Root<GProject> root = criteria.from(GProject.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));

        // For Deltek ERP, gProjectPK is used instead of hostProjectId to fetch Project records.
        Predicate nonDeltekErpCondition = builder.and(builder.in(root.get("hostProjectId")).value(projectIdList),
                builder.notEqual(root.get("hostMrpType"), EnumTypes.MRP_TYPE.DELTEK.getValue()));
        Predicate deltekErpCondition = builder.and(builder.in(root.get("gProjectPK")).value(projectIdList),
                builder.equal(root.get("hostMrpType"), EnumTypes.MRP_TYPE.DELTEK.getValue()));
        Predicate mrpCondition = builder.or(nonDeltekErpCondition, deltekErpCondition);
        predicates.add(mrpCondition);

        predicates.add(builder.equal(root.get("rStatus"), "A"));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        projectList = session.createQuery(criteria).getResultList();

        return projectList;
    }

    public List<GProjectTask> getTaskList(String businessUnit, List<Long> taskIdList){
        List<GProjectTask> taskList = new ArrayList<>();
        if(taskIdList.size() == 0) {
            return taskList;
        }

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GProjectTask> criteria = builder.createQuery(GProjectTask.class);
        Root<GProjectTask> root = criteria.from(GProjectTask.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("rStatus"), "A"));
        predicates.add(builder.in(root.get("taskId")).value(taskIdList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        taskList = session.createQuery(criteria).getResultList();

        return taskList;
    }
    
}
