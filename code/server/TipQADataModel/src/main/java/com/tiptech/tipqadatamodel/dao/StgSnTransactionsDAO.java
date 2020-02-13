// LINT_TAG ABFB3617073547D1FFC037FB7C46C29749BF198E19C6795FB3C5CDEDADCD895A
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgSnTransactions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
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

@Repository(value = "StgSnTransactionsDAO")
@Transactional
public class StgSnTransactionsDAO {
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Sn Transaction"+logMessage , logs);
            }
            response = true;
        } catch (Exception e) {
            stgSnTransactions.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);

            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Sn Transaction"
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
        Criteria cr = session.createCriteria(StgSnTransactions.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        return (List<StgSnTransactions>) cr.list();
    }

    private void validateSnTransactions(StgSnTransactions stgSnTransactions, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgSnTransactions.setHostOrganization(stgSnTransactions.validate("HOST_ORGANIZATION", stgSnTransactions.getHostOrganization(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setBusinessUnit(stgSnTransactions.validate("BUSINESS_UNIT", stgSnTransactions.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setWarehouse(stgSnTransactions.validate("WAREHOUSE", stgSnTransactions.getWarehouse(), 8, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setPartNumber(stgSnTransactions.validate("PART_NUMBER", stgSnTransactions.getPartNumber(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setPartDesc(stgSnTransactions.validate("PART_DESC", stgSnTransactions.getPartDesc(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setPartDesc2(stgSnTransactions.validate("PART_DESC_2", stgSnTransactions.getPartDesc2(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setUnitOfMeasure(stgSnTransactions.validate("UNIT_OF_MEASURE", stgSnTransactions.getUnitOfMeasure(), 3, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setPartRevision(stgSnTransactions.validate("PART_REVISION", stgSnTransactions.getPartRevision(), 3, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setSubinventory(stgSnTransactions.validate("SUBINVENTORY", stgSnTransactions.getSubinventory(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setLocationDescription(stgSnTransactions.validate("LOCATION_DESCRIPTION", stgSnTransactions.getLocationDescription(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setRow(stgSnTransactions.validate("ROW", stgSnTransactions.getRow(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setRack(stgSnTransactions.validate("RACK", stgSnTransactions.getRack(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setBin(stgSnTransactions.validate("BIN", stgSnTransactions.getBin(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setDelimiter(stgSnTransactions.validate("DELIMITER", stgSnTransactions.getDelimiter(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setLocator(stgSnTransactions.validate("LOCATOR", stgSnTransactions.getLocator(), 204, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setSerialnum(stgSnTransactions.validate("SERIALNUM", stgSnTransactions.getSerialnum(), 40, true, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setLotNumber(stgSnTransactions.validate("LOT_NUMBER", stgSnTransactions.getLotNumber(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setPlanningGroup(stgSnTransactions.validate("PLANNING_GROUP", stgSnTransactions.getPlanningGroup(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setrStatus(stgSnTransactions.validate("R_STATUS", stgSnTransactions.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setTransType(stgSnTransactions.validate("TRANS_TYPE", stgSnTransactions.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgSnTransactions.setHostMrpType(stgSnTransactions.validate("HOST_MRP_TYPE", stgSnTransactions.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
    }

}
