// LINT_TAG 38466C1641D0CE7B81DCAC423F6AE8AC730EB274E11E2371B48CA71FAF2898E1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import com.tiptech.tipqadatamodel.domain.StgRepairOrder;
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
@Repository(value = "StgRepairOrderDAO")
@Transactional
public class StgRepairOrderDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(StgRepairOrderDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public GRepairOrders getRepairOrder(String businessUnit, String repairNumber){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "repairNumber", repairNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GRepairOrders repairOrder = querySingle(session, GRepairOrders.class, conditions);
        if (Objects.isNull(repairOrder)) {
            repairOrder = new GRepairOrders();
            repairOrder.setRepairNumber(repairNumber);
            repairOrder.setBusinessUnit(businessUnit);

            //defaults for new record
            repairOrder.setRStatus("A");
        }
        return repairOrder;
    }

    public List<StgRepairOrder> getRepairOrders(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "transType", "A"));
        return queryList(StgRepairOrder.class, conditions, session);
    }

    private void validateRepairOrder(StgRepairOrder repairOrder, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(repairOrder, logId, agentInfo, currentTime, logs);
        repairOrder.validateAllStringColumns(validationDto);
    }

    public Boolean saveRepairOrder(StgRepairOrder repairOrder, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            validateRepairOrder(repairOrder, logId, agentInfo, logs);
            if (repairOrder.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(repairOrder);
                }
                else{
                    session.update(repairOrder);
                }

                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved repairOrder: " + repairOrder.getRepairNumber(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + repairOrder, logs);
            }
            response = true;
        }
        catch (Exception e) {
            repairOrder.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved repairOrder: " + repairOrder.getRepairNumber() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }

        return response;
    }

}
