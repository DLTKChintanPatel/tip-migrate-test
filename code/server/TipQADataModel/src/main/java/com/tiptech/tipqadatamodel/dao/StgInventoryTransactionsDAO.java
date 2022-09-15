// LINT_TAG C4B57CD17FB3AEBFD70A7A48BD2E90E144A35B9AC38A1BEE95B81DE6F2308509
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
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
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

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

    public List<STGInventoryTransaction> getSTGInventoryTransactions(String businessUnit, List<String> subInventories) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(STGInventoryTransaction.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        if (!isNull(subInventories)) {
            cr.add(Restrictions.in("subinventoryCode",subInventories));
        }
        cr.addOrder(Order.asc("createTransactionId"));
        cr.addOrder(Order.asc("lastUpdateTransactionId"));
        return (List<STGInventoryTransaction>) cr.list();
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Inventory Transaction Record  : " + logMessage, logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail: " + stgInventoryTransaction, logs);
            }
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            stgInventoryTransaction.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Inventory Transaction Record"+ logMessage +"; Exception: " + e.getMessage(), logs);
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
