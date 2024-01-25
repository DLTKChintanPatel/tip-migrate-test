// LINT_TAG 68C13791F1A8A015B6F5D4F15F776ED6CB40FD6382B80DEF6B084E567CC55383
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgSnTransactions;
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
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "StgSnTransactionsDAO")
@Transactional
public class StgSnTransactionsDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgSnTransactionsDAO.class);

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private SessionFactory sessionFactory;

    public  Boolean saveSnTransaction(StgSnTransactions stgSnTransactions, Boolean isNewRecord, Long logId,
                                       AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        String logMessage = String.format("Lot Transcation Record: Part Number: %s, Quantity: %s, " +
                        "Lot Code: %s, Warehouse: %s, " +
                        "Subinventory: %s", stgSnTransactions.getPartNumber(), stgSnTransactions.getTransactionQuantity(),
                stgSnTransactions.getSerialnum(), stgSnTransactions.getWarehouse(), stgSnTransactions.getSubinventory());

        try {
            validateSnTransactions(stgSnTransactions, logId, agentInfo, logs);
            if(stgSnTransactions.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgSnTransactions);
                } else {
                    session.update(stgSnTransactions);
                }
                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Sn Transaction"+logMessage , logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail"+stgSnTransactions , logs);
            }
            response = true;
        } catch (Exception e) {
            stgSnTransactions.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);

            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Sn Transaction"
                    + logMessage +  "; Exception: " + e.getMessage(), logs);
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }


    public List<StgSnTransactions> getSnTransactions(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgSnTransactions.class, conditions, session);
    }

    private void validateSnTransactions(StgSnTransactions stgSnTransactions, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgSnTransactions, logId, agentInfo, currentTime, logs);
        stgSnTransactions.validateAllStringColumns(validationDto);
    }

}
