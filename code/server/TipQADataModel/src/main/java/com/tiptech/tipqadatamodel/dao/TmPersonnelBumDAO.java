// LINT_TAG 157250A0ABA38F96C4444EB3A7AA0D95866BF00DBD39F4DD8E43D38E69ED7D77
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBumJob;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBumJob;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "tmPersonnelBumDAO")
public class TmPersonnelBumDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(StgPersonnelBumDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public Boolean saveOrUpdateTmPersonnelBum(TmPersonnelBum tmPersonnelBum, Boolean newRecord, long logId,
                                              AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws  Exception {
        Boolean response = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (newRecord) {
                session.save(tmPersonnelBum);
            } else {
                session.update(tmPersonnelBum);
            }
             tx.commit();
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved TmPersonnelBum record Dept num : " + tmPersonnelBum.getDeptNum() + " Exception " + e.getMessage(), logs);
            logger.error(e);
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
    
    @Transactional
    public TmPersonnelBum getTmPersonnelBumByPersonnelId(AgentInfoDTO agentInfo,Long Pisn, String businessUnit, long logId, List<AgentLogDTO> logs) throws Exception {
        TmPersonnelBum tmPersonnelBum = null;
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "pisn", Pisn));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            tmPersonnelBum = querySingle(TmPersonnelBum.class, conditions);
            
            if (tmPersonnelBum == null) {
                tmPersonnelBum = new TmPersonnelBum();
                tmPersonnelBum.setBusinessUnit(businessUnit);
                tmPersonnelBum.setRevision(1);
            }
            
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, " Exception " + e.getMessage(), logs);
            logger.error(e);
            throw e;
        } 
        return tmPersonnelBum;
    }
    
    @Transactional
    public List<StgPersonnelBum> getStgPersonnelBumByPersonnelId(AgentInfoDTO agentInfo, String personnelId,long logId, List<AgentLogDTO> logs) {
        List<StgPersonnelBum> stgPersonnelBums = null;
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "personnelId", personnelId));
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
            stgPersonnelBums = queryList(StgPersonnelBum.class, conditions);

        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, " Exception " + e.getMessage(), logs, stackTrace);
        }
        return stgPersonnelBums;
    }

    @Transactional
    public List<StgPersonnelBum> getStgPersonnelBumByPersonnelIdOrLoginId(AgentInfoDTO agentInfo, String loginid, long logId, List<AgentLogDTO> logs, String personnelId) {
        if(StringHelper.isNullorEmpty(personnelId) && StringHelper.isNullorEmpty(loginid)) {
            return null;
        }
        List<StgPersonnelBum> stgPersonnelBums = null;

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            if(personnelId != null) {
                conditions.add(new QueryCondition(ConditionType.EQ, "personnelId", personnelId));
            } else {
                conditions.add(new QueryCondition(ConditionType.NULL, "personnelId", null));
            }
            if(StringHelper.isNullorEmpty(personnelId)) {
                conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
            }
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
            stgPersonnelBums = queryList(StgPersonnelBum.class, conditions);

        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, " Exception " + e.getMessage(), logs, stackTrace);
        }
        return stgPersonnelBums;
    }

    @Transactional
    public  List<StgPersonnelBumJob> getPersonnelBumJobs(String personnelId, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "personnelId", personnelId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        List<StgPersonnelBumJob> stgPersonnelBumJobList = queryList(StgPersonnelBumJob.class, conditions);
        return  stgPersonnelBumJobList;
    }

    @Transactional
    public TmPersonnelBumJob getTmPerjonnelBumJob(Long pisn, String jobCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "pisn", pisn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "jobCode", jobCode));
        TmPersonnelBumJob tmPersonnelBumJob = querySingle(TmPersonnelBumJob.class, conditions);
        return tmPersonnelBumJob;
    }

    @Transactional
    public Boolean saveOrUpdateStgPersonnelBumJob(StgPersonnelBumJob stgPersonnelBumJob, long logId,
                                              AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws  Exception {
        Boolean response = false;
        Session session = null;
        Transaction tx = null;
        try {
            validatePersonnelBumJob(stgPersonnelBumJob, logId, agentInfo, logs);
            if(stgPersonnelBumJob.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                session = sessionFactory.openSession();
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                session.saveOrUpdate(stgPersonnelBumJob);
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "Saved TmPersonnelBum record Personnel ID: "+ stgPersonnelBumJob.getPersonnelId() +
                                "  Job Code : " + stgPersonnelBumJob.getJobCode() , logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "Saved Record Detail: "+ stgPersonnelBumJob , logs);
            }
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved TmPersonnelBum record Personnel ID: "+ stgPersonnelBumJob.getPersonnelId() +
                            "  Job Code : " + stgPersonnelBumJob.getJobCode() + " Exception " + e.getMessage(), logs);
            logger.error(e);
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

    @Transactional
    public void saveOrUpdateTmPersonnelBumJob(TmPersonnelBumJob tmPersonnelBumJob) throws Exception {
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            session.saveOrUpdate(tmPersonnelBumJob);
            tx.commit();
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
    }

    private void validatePersonnelBumJob(StgPersonnelBumJob personnelBumJob, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(personnelBumJob, logId, agentInfo, currentTime, logs);
        personnelBumJob.validateAllStringColumns(validationDto);
    }

}
