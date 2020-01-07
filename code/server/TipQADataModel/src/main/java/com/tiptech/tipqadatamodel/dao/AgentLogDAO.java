// LINT_TAG AA7C09487C4DB48FD899E14409384E243D6C3D9576710374BA629F231421612B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAgentLogDetail;
import com.tiptech.tipqadatamodel.domain.GAgentLogHeader;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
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
public class AgentLogDAO {
    
    final static Logger logger = LogManager.getLogger(AgentLogDAO.class); 

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;
    
    public List<AgentLogDTO> getAgentLog(String businessUnit, String serviceType, String processType, String agentType) throws SQLException, IOException {
        return getAgentLog(businessUnit, serviceType, processType, agentType, null, null);
    }
    
    public List<AgentLogDTO> getAgentLog(String businessUnit, String serviceType, String processType, String agentType,
            Long skipRows, Long takeRows) throws SQLException, IOException {
        List<AgentLogDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select H.*, D.LOG_DATE, D.LOG_LEVEL, D.LOG_TRACE, D.AGENT_LOG_DETAIL_ID ");
		sql.append("from G_AGENT_LOG_HEADER H, G_AGENT_LOG_DETAIL D ");
		sql.append("where H.LOG_ID = D.LOG_ID");
		sql.append("  and BUSINESS_UNIT = :businessUnit ");
		sql.append("  and SERVICE_TYPE = :serviceType ");
		sql.append("  and PROCESS_TYPE = :processType ");
		sql.append("  and AGENT_TYPE = :agentType ");
		sql.append(" order by D.AGENT_LOG_DETAIL_ID DESC, H.LOG_ID DESC, D.LOG_DATE DESC ");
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
        SQLQuery query = session.createSQLQuery(sql.toString());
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
    
    public Long getAgentLogCount(String businessUnit, String serviceType, String processType, String agentType) throws SQLException, IOException {
        Long response;
        
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select COUNT(1) ");
		sql.append("from G_AGENT_LOG_HEADER H, G_AGENT_LOG_DETAIL D ");
		sql.append("where H.LOG_ID = D.LOG_ID");
		sql.append("  and BUSINESS_UNIT = :businessUnit ");
		sql.append("  and SERVICE_TYPE = :serviceType ");
		sql.append("  and PROCESS_TYPE = :processType ");
		sql.append("  and AGENT_TYPE = :agentType ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
    
    public long pushAgentLog(AgentLogDTO agentLogDTO, boolean insertOnlyDetail) throws SQLException {
        long response = 0L; 
        if (!Objects.isNull(agentLogDTO)) {
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                response = getLogHeaderId(session, insertOnlyDetail, agentLogDTO);

                if (response > 0L) {
                    saveLogDetails(session, agentLogDTO, response);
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

    public long pushAgentLog(List<AgentLogDTO> agentLogDTOs, boolean insertOnlyDetail) throws SQLException {
        long response = 0L;
        if (agentLogDTOs != null && !agentLogDTOs.isEmpty()) {

            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                AgentLogDTO firstLog = agentLogDTOs.get(0);

                response = getLogHeaderId(session, insertOnlyDetail, firstLog);

                try {
                    tx = session.beginTransaction();
                    tx.setTimeout(10000);
                    if (response > 0L) {
                        for (AgentLogDTO agentLogDTO: agentLogDTOs) {
                            if (!Objects.isNull(agentLogDTO)) {
                                saveLogDetails(session, agentLogDTO, response);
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

    private long getLogHeaderId(Session session, boolean insertOnlyDetail, AgentLogDTO log) {
        if (insertOnlyDetail) {
            return log.getLogId();
        }
        else{
            GAgentLogHeader logHeader = new GAgentLogHeader();
            saveLogHeader(session, logHeader, log);
            return logHeader.getLogId();
        }
    }

    private void saveLogDetails(Session session, AgentLogDTO agentLogDTO, long logId) throws SQLException {
        try {
            GAgentLogDetail logDetail = new GAgentLogDetail();
            BeanUtils.copyProperties(agentLogDTO, logDetail);
            logDetail.setLogLevel(agentLogDTO.getLogLevel());
            logDetail.setLogId(logId);
            if(logDetail.getLogDate() == null) {
                logDetail.setLogDate(dateUtils.getCurrentSQLDate());
            }
            session.save(logDetail);
        } catch (Exception ex) {
            throw ex;
        }
    }

    private void saveLogHeader(Session session, GAgentLogHeader logHeader, AgentLogDTO log) {
        BeanUtils.copyProperties(log, logHeader);
        session.save(logHeader);
    }

    public List<AgentLogDTO> getAgentLogUpdates(String businessUnit, String serviceType, String processType, String agentType, long lastLogId) throws SQLException, IOException {
        List<AgentLogDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select H.*, D.LOG_DATE, D.LOG_LEVEL, D.LOG_TRACE, D.AGENT_LOG_DETAIL_ID ");
		sql.append("from G_AGENT_LOG_HEADER H, G_AGENT_LOG_DETAIL D ");
		sql.append("where H.LOG_ID = D.LOG_ID");
		sql.append("  and BUSINESS_UNIT = :businessUnit ");
		sql.append("  and SERVICE_TYPE = :serviceType ");
		sql.append("  and PROCESS_TYPE = :processType ");
		sql.append("  and AGENT_TYPE = :agentType ");		
		sql.append("  and D.AGENT_LOG_DETAIL_ID > :lastLogId ");
		sql.append(" order by D.AGENT_LOG_DETAIL_ID DESC, H.LOG_ID DESC, D.LOG_DATE DESC ");
		
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);
        query.setParameter("processType", processType);
        query.setParameter("agentType", agentType);
        query.setParameter("lastLogId", lastLogId);
        query.setMaxResults(100000);

        List<Object[]> agentLogs = query.list();
        for (Object[] queryResult : agentLogs) {
            AgentLogDTO dto = new AgentLogDTO(queryResult);
            response.add(dto);
        }    

        return response;
    }
    
    public void deleteAgentLogFromDate(String businessUnit, String serviceType, String processType, String agentType, Date deleteFromDate) {
        // select the logIds to delete
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" select H.LOG_ID ");
        sql.append(" from G_AGENT_LOG_HEADER H ");
        sql.append(" where H.LOG_ID IN (SELECT D.LOG_ID FROM G_AGENT_LOG_DETAIL D WHERE D.LOG_DATE <= :deleteFrom) ");
        sql.append("  and BUSINESS_UNIT = :businessUnit ");
        sql.append("  and SERVICE_TYPE = :serviceType ");
        sql.append("  and PROCESS_TYPE = :processType ");
        sql.append("  and AGENT_TYPE = :agentType ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("deleteFrom", deleteFromDate);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);
        query.setParameter("processType", processType);
        query.setParameter("agentType", agentType);
        
        StringBuilder logMessage = new StringBuilder(1024);
        logMessage.append("The Query to delete is :"+sql.toString());
        logMessage.append(", and the runtime parameters are : D.LOG_DATE = ");
        logMessage.append(deleteFromDate!=null ? deleteFromDate.toString() : "INPUT VALUE IS NULL");
        logMessage.append("\n");
        
        logMessage.append(",BUSINESS_UNIT = ");
        logMessage.append(businessUnit!=null ? businessUnit : "INPUT VALUE IS NULL");
        logMessage.append("\n");
        
        logMessage.append(",SERVICE_TYPE = ");
        logMessage.append(serviceType!=null ? serviceType : "INPUT VALUE IS NULL");
        logMessage.append("\n");
        
        logMessage.append(",PROCESS_TYPE = ");
        logMessage.append(processType!=null ? processType : "INPUT VALUE IS NULL");
        logMessage.append("\n");
        
        logMessage.append(",AGENT_TYPE = ");
        logMessage.append(agentType!=null ? agentType : "INPUT VALUE IS NULL");
        logMessage.append("\n");
        
        
        List<Long> logIdToDelete = query.list();
        logger.debug(logMessage.toString());
        if (logIdToDelete != null) {
            logger.debug("SIZE of items to delete is : "+logIdToDelete.size());
        }
        /*
        Temporarily commenting so Muntasir can look into this issue where we cannot have in IN clause more than 2100 characters.
        https://stackoverflow.com/questions/23045912/the-incoming-request-has-too-many-parameters-the-server-supports-a-maximum-of-2/29129807
        if (!logIdToDelete.isEmpty()) {
            // delete header
            SQLQuery headerDeleteQuery = session.createSQLQuery(" DELETE FROM G_AGENT_LOG_HEADER WHERE LOG_ID IN (:logIds) ");
            headerDeleteQuery.setParameter("logIds", logIdToDelete);
            headerDeleteQuery.executeUpdate();

            // delete detail
            SQLQuery detailDeleteQuery = session.createSQLQuery(" DELETE FROM G_AGENT_LOG_DETAIL WHERE LOG_ID IN (:logIds) ");
            detailDeleteQuery.setParameter("logIds", logIdToDelete);
            detailDeleteQuery.executeUpdate();
        }*/
    }
    
    public GAgentLogHeader getAgentLogHeader(long logId){
        Session session = sessionFactory.openSession();
        Criteria cr = session.createCriteria(GAgentLogHeader.class);
        cr.add(Restrictions.eq("logId", logId));
        GAgentLogHeader record = (GAgentLogHeader) cr.uniqueResult();
        return record;
    }
}
