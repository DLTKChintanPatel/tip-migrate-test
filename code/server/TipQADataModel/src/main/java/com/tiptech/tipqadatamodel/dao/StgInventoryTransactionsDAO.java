// LINT_TAG 4986B1B991858EDFB81D3FC91BB4FACE984DAC473D65F13C438D2D6087E38D7C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.Arrays;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "StgInventoryTransactionsDAO")
@Transactional
public class StgInventoryTransactionsDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(StgInventoryTransactionsDAO.class);

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

   @Autowired
    private SessionFactory sessionFactory;

    public List<STGInventoryTransaction> getSTGInventoryTransactions(String businessUnit, List<String> subInventories) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        if (!isNull(subInventories)) {
            conditions.add(new QueryCondition(ConditionType.IN, "subinventoryCode",subInventories));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"createTransactionId"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"lastUpdateTransactionId"));
        return queryList(STGInventoryTransaction.class, conditions, orders);
    }

    public Boolean saveInventoryTransaction(STGInventoryTransaction stgInventoryTransaction, boolean newRecord, Long logId,
                                            AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        String logMessage = stgInventoryTransaction.toString();

        try {
            validateInventoryTransaction(stgInventoryTransaction, logId, agentInfo, logs);
            if(stgInventoryTransaction.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if(newRecord) {
                    session.save(stgInventoryTransaction);
                } else {
                    session.update(stgInventoryTransaction);
                }

                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Inventory Transaction Record  : " + logMessage, logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail: " + stgInventoryTransaction, logs);
            }
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            stgInventoryTransaction.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Inventory Transaction Record"+ logMessage +"; Exception: " + e.getMessage(), logs);
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    private void validateInventoryTransaction(STGInventoryTransaction stgInventoryTransaction, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgInventoryTransaction, logId, agentInfo, currentTime, logs);
        stgInventoryTransaction.validateAllStringColumns(validationDto);
    }
}
