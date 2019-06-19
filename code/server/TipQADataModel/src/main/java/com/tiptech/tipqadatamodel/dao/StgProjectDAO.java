// LINT_TAG A3EF00FBB16D107BA5EC8CFBE8AB557A1CCEB53F5F3A8E7F582BB6A1F1121792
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
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import java.util.List;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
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
            
            //defaults for new record
            project.setrStatus("A");
        }
        return project;
    }
    
    public List<StgProject> getProjects(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgProject.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("transType", "A"));
        List<StgProject> response = (List<StgProject>) cr.list();
        return response;
    }
    
    public GProjectTask getProjectTask(String businessUnit, String projectName){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProject.class);
        cr.add(Restrictions.eq("project", projectName));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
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
    
    
    private void validateProject(StgProject project, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {                     
    
        project.setrStatus(project.validate("R_STATUS", project.getrStatus(), 1, false, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("CONTRACT", project.getContract(), 130, false, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("PRIORITY_RATING", project.getPriorityRating(), 30, false, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("BUSINESS_UNIT", project.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("TRANS_TYPE", project.getTransType(), 1, true, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("HOST_MRP_TYPE", project.getHostMrpType(), 12, false, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("HOST_ORGANIZATION", project.getHostOrganization(), 10, true, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("PROJECT", project.getProject(), 50, true, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("PROJECT_DESC", project.getProjectDesc(), 60, false, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("TASK_NUMBER", project.getTaskNumber(), 30, true, logId, agentInfo, agentLog));
        project.setrStatus(project.validate("TASK_NAME", project.getTaskName(), 60, true, logId, agentInfo, agentLog));
 
    }

    public Boolean saveProject(StgProject project, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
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
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "Saved project: " + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
        return response;
    }
    
}
