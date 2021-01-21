package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgInventoryTransaction;
import com.tiptech.tipqadatamodel.domain.StgLotTransactions;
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
import java.util.Date;
import java.util.List;

@Repository(value = "StgInventoryTransactionsDAO")
@Transactional
public class StgInventoryTransactionsDAO {

    final static Logger logger = LogManager.getLogger(StgInventoryTransactionsDAO.class);

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

   @Autowired
    private SessionFactory sessionFactory;

    public List<StgInventoryTransaction> getSTGInventoryTransactions(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgInventoryTransaction.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        return (List<StgInventoryTransaction>) cr.list();
    }

    public Boolean saveInventoryTransaction(StgInventoryTransaction stgInventoryTransaction, Boolean isNewRecord, Long logId,
                                      AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        String logMessage = String.format("Part Number: %s, Quantity: %s, " +
                        "Lot Code: %s, Lot Expiration Date: %s, Warehouse: %s, " +
                        "Subinventory: %s", stgInventoryTransaction.getPartNumber(), stgInventoryTransaction.getTransactionQuantity(),stgInventoryTransaction.getLotNumber(),
                String.valueOf(stgInventoryTransaction.getExpirationDate()), stgInventoryTransaction.getWarehouse(), stgInventoryTransaction.getSubinventory());

        try {
            validateInventoryTransaction(stgInventoryTransaction, logId, agentInfo, logs);
            if(stgInventoryTransaction.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgInventoryTransaction);
                } else {
                    session.update(stgInventoryTransaction);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Lot Transaction Record  : " + logMessage, logs);
            }
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            stgInventoryTransaction.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Lot Transaction Record"+ logMessage +"; Exception: " + e.getMessage(), logs);
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    private void validateInventoryTransaction(StgInventoryTransaction stgInventoryTransaction, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgInventoryTransaction, logId, agentInfo, currentTime, logs);
        stgInventoryTransaction.validateAllStringColumns(validationDto);
    }
}
