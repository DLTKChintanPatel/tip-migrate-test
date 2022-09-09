// LINT_TAG 4C71718CD24845BE7697F83EF59515F891D591C8E2E177C74817D2991A5D9B1D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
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
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.jdbc.TooManyRowsAffectedException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "StgWorkOrderRouteHeaderDAO")
@Transactional
public class StgWorkOrderRouteHeaderDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;
    
    public List<StgWorkOrderRouteHeader> getWorkOrderRouteHeader(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgWorkOrderRouteHeader.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgWorkOrderRouteHeader> response = (List<StgWorkOrderRouteHeader>) cr.list();
        if(response != null && !response.isEmpty()) {
            for (StgWorkOrderRouteHeader sworh : response) {
                session.detach(sworh);
            }
        }
        return response;
    }
    
    public Boolean saveWorkOrderRouteHeader(StgWorkOrderRouteHeader stgWorkOrderRouteHeader, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        try {
            validateWoRouteHeader(stgWorkOrderRouteHeader, logId, agentInfo, logs);
            if (stgWorkOrderRouteHeader.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgWorkOrderRouteHeader);
                }
                else{
                    session.update(stgWorkOrderRouteHeader);
                }

                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order Route Header: " + stgWorkOrderRouteHeader.getWorkOrder(), logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgWorkOrderRouteHeader, logs);
            }
            response = true;
        }
        catch (TooManyRowsAffectedException e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Work order: " + stgWorkOrderRouteHeader.getWorkOrder()+ "; Exception: " + " Too many rows containing same constraints", logs);
            logger.error("StgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader", e);
        }
        catch (Exception e) {
            stgWorkOrderRouteHeader.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Work order: " + stgWorkOrderRouteHeader.getWorkOrder()+ "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            logger.error("StgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader", e);
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
    
    public StgWorkOrderRouteHeader getStgRouteHeader(String hostOrganization, String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgWorkOrderRouteHeader.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.setMaxResults(1);
        cr.addOrder(Order.desc("workOrderRouteHeaderId"));
        StgWorkOrderRouteHeader response = (StgWorkOrderRouteHeader) cr.uniqueResult();
        return response;
    }

    private void validateWoRouteHeader(StgWorkOrderRouteHeader stgWorkOrderRouteHeader, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgWorkOrderRouteHeader, logId, agentInfo, currentTime, logs);
        stgWorkOrderRouteHeader.validateAllStringColumns(validationDto);
    }
    
    public List<StgWorkOrderRouteHeader> getWorkOrderRouteHeaderList(String workOrder, String rStatus, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<StgWorkOrderRouteHeader> response = queryList(StgWorkOrderRouteHeader.class, conditions);
        return response;
    }
}
