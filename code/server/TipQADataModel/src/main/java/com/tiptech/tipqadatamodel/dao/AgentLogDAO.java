// LINT_TAG 90DB86ED35BF3EEFE369D0F6753CF398CDA1D9CED9410EB0290EEAAA1C5419ED
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAgentLog;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "AgentLogDAO")
@Transactional
public class AgentLogDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(AgentLogDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    public List<AgentLogDTO> getAgentLog(String businessUnit, String serviceType, String processType, String agentType) throws SQLException, IOException {
        return getAgentLog(businessUnit, serviceType, processType, agentType, null, null);
    }

    public synchronized List<AgentLogDTO> getAgentLog(String businessUnit, String serviceType, String processType, String agentType,
            Long skipRows, Long takeRows) throws SQLException, IOException {
        List<AgentLogDTO> response = new ArrayList();

        StringBuilder sql = new StringBuilder(1024);
		sql.append("select LOG_ID, SERVICE_TYPE, PROCESS_TYPE, AGENT_TYPE, BUSINESS_UNIT, ");
        sql.append("LOG_DATE, LOG_LEVEL, LOG_TRACE, LOG_ID_FOR_EACH_RUN, GROUPING_ID ");
		sql.append("from G_AGENT_LOG ");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" WITH(NOLOCK) ");
        }
		sql.append("where BUSINESS_UNIT = :businessUnit ");
		sql.append("  and SERVICE_TYPE = :serviceType ");
		sql.append("  and PROCESS_TYPE = :processType ");
		sql.append("  and AGENT_TYPE = :agentType ");
		sql.append(" order by LOG_ID_FOR_EACH_RUN DESC, LOG_DATE DESC, GROUPING_ID DESC ");
        if(skipRows == null) {
            skipRows = 0L;
        }
        sql.append(" OFFSET :skipRows ROWS ");
	if(takeRows != null) {
            sql.append(" FETCH NEXT :takeRows ROWS ONLY ");
        } else {
            sql.append(" FETCH NEXT 100000 ROWS ONLY ");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);
        query.setParameter("processType", processType);
        query.setParameter("agentType", agentType);
        query.setParameter("skipRows", skipRows);
        if(takeRows != null) {
            query.setParameter("takeRows", takeRows);
        }

        List<Object[]> agentLogs = query.list();
        for (Object[] queryResult : agentLogs) {
            AgentLogDTO dto = new AgentLogDTO(queryResult);
            response.add(dto);
        }

        return response;
    }

    public synchronized Long getAgentLogCount(String businessUnit, String serviceType, String processType, String agentType) throws SQLException, IOException {
        Long response;

        StringBuilder sql = new StringBuilder(1024);
		sql.append("select COUNT(1) ");
		sql.append("from G_AGENT_LOG ");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" WITH(READPAST) ");
        }
		sql.append("where BUSINESS_UNIT = :businessUnit ");
		sql.append("  and SERVICE_TYPE = :serviceType ");
		sql.append("  and PROCESS_TYPE = :processType ");
		sql.append("  and AGENT_TYPE = :agentType ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);
        query.setParameter("processType", processType);
        query.setParameter("agentType", agentType);
        response = Long.valueOf(String.valueOf(query.uniqueResult()));
        if(response == null) {
            response = 0L;
        }
        return response;
    }

    public synchronized long pushAgentLog(AgentLogDTO agentLogDTO, boolean firstLog) throws SQLException {
        long response = 0L;
        if (!Objects.isNull(agentLogDTO)) {
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                response = getLogHeaderId(agentLogDTO, firstLog);

                if (response > 0L) {
                    saveAgentLog(session, agentLogDTO, response);
                    tx.commit();
                }
                session.close();
            }
            catch (Exception e) {
                if (tx != null) {
                    tx.rollback();
                }
                session.close();
                throw e;
            }
        }
        return response;
    }

    public synchronized long pushAgentLog(List<AgentLogDTO> agentLogDTOs, boolean firstLog) throws SQLException {
        long response = 0L;
        if (agentLogDTOs != null && !agentLogDTOs.isEmpty()) {

            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {

                response = getLogHeaderId(agentLogDTOs.get(0), firstLog);

                try {
                    tx = session.beginTransaction();
                    tx.setTimeout(10000);
                    if (response > 0L) {
                        for (AgentLogDTO agentLogDTO: agentLogDTOs) {
                            if (!Objects.isNull(agentLogDTO)) {
                                saveAgentLog(session, agentLogDTO, response);
                            }
                        }
                    }
                    tx.commit();
                }
                catch (Exception e) {
                    if (tx != null) {
                        tx.rollback();
                    }
                    throw e;
                }
            } finally {
                session.close();
            }
        }
        return response;
    }

    private long getLogHeaderId(AgentLogDTO log, boolean firstLog) {
        if (!firstLog) {
            return log.getLogIdForEachRun();
        }
        else{
            ZNextId zNextIdSn = getNext("G_AGENT_LOG", log.getBusinessUnit(), "LOG_ID_FOR_EACH_RUN");
            return zNextIdSn != null ? zNextIdSn.getNextId() : 0L;
        }
    }

    private long saveAgentLog(Session session, AgentLogDTO agentLogDTO, long logIdForEachRun) throws SQLException {
        try {
            GAgentLog agentLog = new GAgentLog();
            BeanUtils.copyProperties(agentLogDTO, agentLog);
            agentLog.setLogIdForEachRun(logIdForEachRun);
            if(agentLog.getLogDate() == null) {
                agentLog.setLogDate(dateUtils.getCurrentSQLDate());
            }
            session.save(agentLog);
            return agentLog.getLogId();
        } catch (Exception ex) {
            throw ex;
        }
    }

    public synchronized List<AgentLogDTO> getAgentLogUpdates(String businessUnit, String serviceType, String processType, String agentType, long lastLogId) throws SQLException, IOException {
        List<AgentLogDTO> response = new ArrayList();

        StringBuilder sql = new StringBuilder(1024);
		sql.append("select LOG_ID, SERVICE_TYPE, PROCESS_TYPE, AGENT_TYPE, BUSINESS_UNIT, ");
        sql.append("LOG_DATE, LOG_LEVEL, LOG_TRACE, LOG_ID_FOR_EACH_RUN, GROUPING_ID ");
		sql.append("from G_AGENT_LOG ");
		sql.append("where BUSINESS_UNIT = :businessUnit ");
		sql.append("  and SERVICE_TYPE = :serviceType ");
		sql.append("  and PROCESS_TYPE = :processType ");
		sql.append("  and AGENT_TYPE = :agentType ");
		sql.append("  and AGENT_LOG_DETAIL_ID > :lastLogId ");
		sql.append(" order by LOG_ID_FOR_EACH_RUN DESC, LOG_ID DESC, LOG_DATE DESC, GROUPING_ID DESC ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);
        query.setParameter("processType", processType);
        query.setParameter("agentType", agentType);
        query.setParameter("lastLogId", lastLogId);
        query.setMaxResults(100000);

        List<Object[]> agentLogs = query.list();
        for (Object[] queryResult : agentLogs) {
            AgentLogDTO dto = new AgentLogDTO(queryResult); //QARBON -->G_AGENT_LOG_HEADER
            response.add(dto);
        }

        return response;
    }

    public synchronized void deleteAgentLogFromDate(String businessUnit, String serviceType, String processType, String agentType, Date deleteFromDate) {
        StringBuilder logHeaderDeletionSql = new StringBuilder(1024);
        logHeaderDeletionSql.append(" DELETE FROM G_AGENT_LOG ");
        logHeaderDeletionSql.append(" WHERE LOG_DATE <= :deleteFrom ");
        logHeaderDeletionSql.append("  and BUSINESS_UNIT = :businessUnit ");
        logHeaderDeletionSql.append("  and SERVICE_TYPE = :serviceType ");
        logHeaderDeletionSql.append("  and PROCESS_TYPE = :processType ");
        logHeaderDeletionSql.append("  and AGENT_TYPE = :agentType ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery logHeaderDeletionQuery = session.createNativeQuery(logHeaderDeletionSql.toString());
        logHeaderDeletionQuery.setParameter("deleteFrom", deleteFromDate);
        logHeaderDeletionQuery.setParameter("businessUnit", businessUnit);
        logHeaderDeletionQuery.setParameter("serviceType", serviceType);
        logHeaderDeletionQuery.setParameter("processType", processType);
        logHeaderDeletionQuery.setParameter("agentType", agentType);
        logHeaderDeletionQuery.executeUpdate();
    }
}
