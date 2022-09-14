// LINT_TAG FFEB6F645826EDC397A5735B60DA8C7C3C636741F21416B8B1BD64633BB31C67
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgLotTransactions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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
import java.util.Date;
import java.util.List;

@Repository(value = "StgLotTransactionsDAO")
@Transactional
public class StgLotTransactionsDAO {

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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Lot Transaction Record  : " + logMessage, logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail  : " + stgLotTransactions, logs);
            }
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            stgLotTransactions.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Lot Transaction Record"+ logMessage +"; Exception: " + e.getMessage(), logs);
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public List<StgLotTransactions> getLotTransactions(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgLotTransactions.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        return (List<StgLotTransactions>) cr.list();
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
        Criteria cr = session.createCriteria(StgLotTransactions.class);
        cr.add(Restrictions.eq("lotNumber", lotNumber));
        cr.add(Restrictions.eq("warehouse",warehouse));
        cr.add(Restrictions.eq("partNumber",partNumber));
        cr.add(Restrictions.eq("subinventory",subInventory));
        cr.add(Restrictions.eq("row",row));
        cr.add(Restrictions.eq("rack",rack));
        cr.add(Restrictions.eq("bin",bin));
        cr.add(Restrictions.eq("projectId",projectId));
        cr.add(Restrictions.eq("taskId",taskId));
        cr.add(Restrictions.eq("businessUnit",BusinessUnit));
        return (StgLotTransactions) cr.uniqueResult();

    }

    private void validateLotTransactions(StgLotTransactions lotTransactions, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(lotTransactions, logId, agentInfo, currentTime, logs);
        lotTransactions.validateAllStringColumns(validationDto);
    }
}
