// LINT_TAG 4196BFF1F8D5F26BEF34CEA81AF0A085757BCCAE100901FAC77113986E055096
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
import java.util.Arrays;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.jdbc.TooManyRowsAffectedException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgWorkOrderRouteHeader> response = queryList(StgWorkOrderRouteHeader.class, conditions, session);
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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved work order Route Header: " + stgWorkOrderRouteHeader.getWorkOrder(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgWorkOrderRouteHeader, logs);
            }
            response = true;
        }
        catch (TooManyRowsAffectedException e) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Work order: " + stgWorkOrderRouteHeader.getWorkOrder()+ "; Exception: " + " Too many rows containing same constraints", logs);
            logger.error("StgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader", e);
        }
        catch (Exception e) {
            stgWorkOrderRouteHeader.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", hostOrganization));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC,"workOrderRouteHeaderId"));
        List<StgWorkOrderRouteHeader> stgWorkOrderRouteHeaders = queryList(StgWorkOrderRouteHeader.class, conditions,
                orders, session, 1);
        StgWorkOrderRouteHeader response = null;
        if(!stgWorkOrderRouteHeaders.isEmpty()){
            response = stgWorkOrderRouteHeaders.get(0);
        }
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
        if(!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<StgWorkOrderRouteHeader> response = queryList(StgWorkOrderRouteHeader.class, conditions);
        return response;
    }
}
