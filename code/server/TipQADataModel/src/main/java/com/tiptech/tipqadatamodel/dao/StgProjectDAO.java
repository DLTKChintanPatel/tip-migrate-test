// LINT_TAG B1736F4BEE9531100FD03CDA3515DFE5D94088F0946077E77A64C7B57F3086BD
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
import java.util.Arrays;

/**
 *
 * @author mob
 */
@Repository(value = "StgProjectDAO")
@Transactional
public class StgProjectDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(StgProjectDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public GProject getProject(String businessUnit, String projectName){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "project", projectName));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GProject project = querySingle(session, GProject.class, conditions);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgProject.class, conditions, session);
    }

    public GProjectTask getProjectTask(String businessUnit, String projectName, long taskId){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "project", projectName));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "taskId", taskId));
        GProjectTask project = querySingle(session, GProjectTask.class, conditions);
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
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Saving New project: " + project.getProject() + " ID: " + project.getProjectId(), logs);
                }
                else{
                    session.update(project);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Updated the project: " + project.getProject() + " ID: " + project.getProjectId(), logs);
                }
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + project, logs);
                tx.commit();

            }
            response = true;
        }
        catch (Exception e) {
            project.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
