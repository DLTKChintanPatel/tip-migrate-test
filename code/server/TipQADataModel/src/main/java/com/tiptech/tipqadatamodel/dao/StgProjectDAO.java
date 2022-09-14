// LINT_TAG B5F78913C5DEC522CDCCC7EE67F15F789FFE90D5E983584217A22E078CC1EDBB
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
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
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

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;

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

    private List<String> addNotNullColumn(AgentInfoDTO agentInfo) {
        List<String> notNullColumn = null;
        if(!"TIPQA".equals(agentInfo.getMrpType())) {
            notNullColumn = new ArrayList<>();
            notNullColumn.add("hostOrganization");
        }
        return notNullColumn;
    }

    private void validateProject(StgProject project, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> list) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(project, logId, agentInfo, currentTime, list, null, addNotNullColumn(agentInfo));
        project.validateAllStringColumns(validationDto);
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
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Saving New project: " + project.getProject() + " ID: " + project.getProjectId(), logs);
                }
                else{
                    session.update(project);
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Updated the project: " + project.getProject() + " ID: " + project.getProjectId(), logs);
                }
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + project, logs);
                tx.commit();

            }
            response = true;
        } 
        catch (Exception e) {
            project.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Error Saving project: " + project.getProject() + " ID: " + project.getProjectId() + "; Exception: " + e.getMessage(), logs);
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
