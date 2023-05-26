// LINT_TAG 7FC9082A4605E040D9F9E752D94ED3E987DAE4C0A383E6190B682F583AF9F8ED
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgLotTransactions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.Arrays;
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

@Repository(value = "StgLotTransactionsDAO")
@Transactional
public class StgLotTransactionsDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public Boolean saveLotTransaction(StgLotTransactions stgLotTransactions, Boolean isNewRecord, Long logId,
                                       AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        String logMessage = String.format("Part Number: %s, Quantity: %s, " +
                "Lot Code: %s, Lot Expiration Date: %s, Warehouse: %s, " +
                "Subinventory: %s", stgLotTransactions.getPartNumber(), stgLotTransactions.getTransactionQuantity(),stgLotTransactions.getLotNumber(),
                String.valueOf(stgLotTransactions.getExpirationDate()), stgLotTransactions.getWarehouse(), stgLotTransactions.getSubinventory());

        try {
            validateLotTransactions(stgLotTransactions, logId, agentInfo, logs);
            if(stgLotTransactions.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgLotTransactions);
                } else {
                    session.update(stgLotTransactions);
                }
                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Lot Transaction Record  : " + logMessage, logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail  : " + stgLotTransactions, logs);
            }
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            stgLotTransactions.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Lot Transaction Record"+ logMessage +"; Exception: " + e.getMessage(), logs);
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public List<StgLotTransactions> getLotTransactions(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgLotTransactions.class, conditions);
    }

    public StgLotTransactions getLotTransactions(Object[] queryResult, String BusinessUnit) {
        String lotNumber = (String) queryResult[19];
        String warehouse = (String) queryResult[2];
        String partNumber = (String) queryResult[3];
        String subInventory = (String) queryResult[3];
        String row = (String) queryResult[11];
        String rack = (String) queryResult[12];
        String bin = (String) queryResult[13];
        Long projectId = queryResult[14] != null ? Long.valueOf(queryResult[14].toString()) : null;
        Long taskId =  queryResult[15] != null ? Long.valueOf(queryResult[15].toString()) : null;
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "lotNumber", lotNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "warehouse",warehouse));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber",partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "subinventory",subInventory));
        conditions.add(new QueryCondition(ConditionType.EQ, "row",row));
        conditions.add(new QueryCondition(ConditionType.EQ, "rack",rack));
        conditions.add(new QueryCondition(ConditionType.EQ, "bin",bin));
        conditions.add(new QueryCondition(ConditionType.EQ, "projectId",projectId));
        conditions.add(new QueryCondition(ConditionType.EQ, "taskId",taskId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit",BusinessUnit));
        return querySingle(session,StgLotTransactions.class,conditions);

    }

    private void validateLotTransactions(StgLotTransactions lotTransactions, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(lotTransactions, logId, agentInfo, currentTime, logs);
        lotTransactions.validateAllStringColumns(validationDto);
    }
}
