// LINT_TAG 4B45A70B1B286AAB3DDFD2713A7ADA12D4E0B6F9108B7FFC05EA5462BE8654A0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgWoCustomer;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.Arrays;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Transaction;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "StgWoCustomerDAO")
@Transactional
public class StgWoCustomerDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public List<StgWoCustomer> getWoCustomer(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgWoCustomer.class, conditions, session);
    }

    public Boolean saveWoCustomer(StgWoCustomer stgWoCustomer, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            validateWoCustomer(stgWoCustomer, logId, agentInfo);
            if (stgWoCustomer.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgWoCustomer);
                }
                else{
                    session.update(stgWoCustomer);
                }

                tx.commit();

                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved work order customer id: " + stgWoCustomer.getCustomerId());
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail: " + stgWoCustomer);

            }
            response = true;
        }
        catch (Exception e) {
            stgWoCustomer.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved work order customer id: " + stgWoCustomer.getCustomerId()+ "; Exception: " + e.getMessage());

            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    private void validateWoCustomer(StgWoCustomer stgWoCustomer, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        stgWoCustomer.setWorkOrder(stgWoCustomer.validate("WORK_ORDER", stgWoCustomer.getWorkOrder(), 240, false, logId, agentInfo, agentLog));
        stgWoCustomer.setCustomerId(stgWoCustomer.validate("CUSTOMER_ID", stgWoCustomer.getCustomerId(), 30, false, logId, agentInfo, agentLog));
        stgWoCustomer.setrStatus(stgWoCustomer.validate("R_STATUS", stgWoCustomer.getrStatus(), 1, true, logId, agentInfo, agentLog));
        stgWoCustomer.setTransType(stgWoCustomer.validate("TRANS_TYPE", stgWoCustomer.getTransType(), 1, true, logId, agentInfo, agentLog));
        stgWoCustomer.setHostMrpType(stgWoCustomer.validate("HOST_MRP_TYPE", stgWoCustomer.getHostMrpType(), 20, true, logId, agentInfo, agentLog));
        stgWoCustomer.setHostOrganization(stgWoCustomer.validate("HOST_ORGANIZATION", stgWoCustomer.getHostOrganization(), 10, false, logId, agentInfo, agentLog));
    }

    public List<StgWoCustomer> getWoCustomer(String businessUnit, String workOrder){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgWoCustomer.class, conditions, session);
    }
}
