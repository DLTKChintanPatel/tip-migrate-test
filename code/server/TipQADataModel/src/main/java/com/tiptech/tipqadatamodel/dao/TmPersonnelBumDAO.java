// LINT_TAG D5294DF725345CA468C48DE36520B762077CCEA310F8951681D1D04739F8853E
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dao.BaseDAO.ConditionType;
import com.tiptech.tipqadatamodel.dao.BaseDAO.QueryCondition;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBumJob;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBumJob;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;
import org.springframework.transaction.annotation.Transactional;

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
    public StgPersonnelBum getStgPersonnelBumByPersonnelId(AgentInfoDTO agentInfo, String personnelId, String businessUnit, long logId, List<AgentLogDTO> logs) {
        StgPersonnelBum stgPersonnelBum = null;
        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "personnelId", personnelId));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
            stgPersonnelBum = querySingle(StgPersonnelBum.class, conditions);
                       
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, " Exception " + e.getMessage(), logs, stackTrace);
        }
        return stgPersonnelBum;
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
        Date currentTime = dateUtils.getCurrentDBDate();
        personnelBumJob.setrStatus(personnelBumJob.validate("R_STATUS", personnelBumJob.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        personnelBumJob.setBusinessUnit(personnelBumJob.validate("BUSINESS_UNIT", personnelBumJob.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        personnelBumJob.setTransType(personnelBumJob.validate("TRANS_TYPE", personnelBumJob.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        personnelBumJob.setJobCode(personnelBumJob.validate("JOB_CODE", personnelBumJob.getJobCode(), 20, true, logId, agentInfo, agentLog, currentTime, logs));

    }

}
