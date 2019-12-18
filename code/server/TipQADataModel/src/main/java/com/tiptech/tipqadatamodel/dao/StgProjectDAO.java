// LINT_TAG CFCFDE64B47CB6D15E27E362678BDA9C69A526D9E3413BD93C233EC0B2F8A169
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GProjectTask;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;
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

/**
 *
 * @author mob
 */
@Repository(value = "StgProjectDAO")
@Transactional
public class StgProjectDAO {
    
    final static Logger logger = LogManager.getLogger(StgProjectDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    @Autowired
    private DateUtils dateUtils;
    
    public GProject getProject(String businessUnit, String projectName){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProject.class);
        cr.add(Restrictions.eq("project", projectName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GProject project = (GProject) cr.uniqueResult();   
        if (Objects.isNull(project)) {
            project = new GProject();
            project.setProject(projectName);
            project.setBusinessUnit(businessUnit);
            project.setrStatus("A");
        }
        return project;
    }
    
    public List<StgProject> getProjects(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgProject.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgProject> response = (List<StgProject>) cr.list();
        return response;
    }
    
    public GProjectTask getProjectTask(String businessUnit, String projectName, long taskId){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProjectTask.class);
        cr.add(Restrictions.eq("project", projectName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("taskId", taskId));
        GProjectTask project = (GProjectTask) cr.uniqueResult();   
        if (Objects.isNull(project)) {
            project = new GProjectTask();
            project.setProject(projectName);
            project.setBusinessUnit(businessUnit);
            
            //defaults for new record
            project.setrStatus("A");
        }
        return project;
    }
    
    
    private void validateProject(StgProject project, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> list) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        project.setrStatus(project.validate("R_STATUS", project.getrStatus(), 1, false, logId, agentInfo, agentLog, currentTime, list));
        project.setContract(project.validate("CONTRACT", project.getContract(), 130, false, logId, agentInfo, agentLog, currentTime, list));
        project.setPriorityRating(project.validate("PRIORITY_RATING", project.getPriorityRating(), 30, false, logId, agentInfo, agentLog, currentTime, list));
        project.setBusinessUnit(project.validate("BUSINESS_UNIT", project.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, list));
        project.setTransType(project.validate("TRANS_TYPE", project.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, list));
        project.setHostMrpType(project.validate("HOST_MRP_TYPE", project.getHostMrpType(), 12, false, logId, agentInfo, agentLog, currentTime, list));
        project.setHostOrganization(project.validate("HOST_ORGANIZATION", project.getHostOrganization(), 10, (!"TIPQA".equals(agentInfo.getMrpType())), logId, agentInfo, agentLog, currentTime, list));
        project.setProject(project.validate("PROJECT", project.getProject(), 50, true, logId, agentInfo, agentLog, currentTime, list));
        project.setProjectDesc(project.validate("PROJECT_DESC", project.getProjectDesc(), 60, false, logId, agentInfo, agentLog, currentTime, list));
        project.setTaskNumber(project.validate("TASK_NUMBER", project.getTaskNumber(), 30, false, logId, agentInfo, agentLog, currentTime, list));
        project.setTaskName(project.validate("TASK_NAME", project.getTaskName(), 60, false, logId, agentInfo, agentLog, currentTime, list));
    }

    public Boolean saveProject(StgProject project, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = null; 
        try {
            session =sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            validateProject(project, logId, agentInfo, logs);
            if (project.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                if (isNewRecord) {
                    session.save(project);
                }
                else{
                    session.update(project);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved project: " + project.getProject() + " ID: " + project.getProjectId(), logs);
            }
            response = true;
        } 
        catch (Exception e) {
            project.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved project: " + project.getProject() + " ID: " + project.getProjectId() + "; Exception: " + e.getMessage(), logs);
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            if(session != null) {
            session.close();
            }
        }
        
        return response;
    }
    
    public Boolean saveOrUpdateProject(Object object) {
        Boolean isSuccess = false;
        Transaction tx = null ;
        Session session = null;
        try{
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(object);
            tx.commit();
            isSuccess = true;
            
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return isSuccess ;
    }
    
}
