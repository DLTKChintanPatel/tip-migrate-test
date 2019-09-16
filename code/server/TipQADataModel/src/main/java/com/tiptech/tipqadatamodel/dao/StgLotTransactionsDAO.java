// LINT_TAG 90D7EA9C2F64A86AA5FEA14DAF83400D1CD3728C2E9B1464C410A39BF74951A4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgLotTransactions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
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

import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;

@Repository(value = "StgLotTransactionsDAO")
public class StgLotTransactionsDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public Boolean saveLotTransaction(StgLotTransactions stgLotTransactions, Boolean isNewRecord, Long logId,
                                       AgentInfoDTO agentInfo, List<AgentLogDTO> logs, Session session) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        String logMessage = String.format("Part Number: %s, Quantity: %s, " +
                "Lot Code: %s, Lot Expiration Date: %s, Warehouse: %s, " +
                "Subinventory: %s", stgLotTransactions.getPartNumber(), stgLotTransactions.getTransactionQuantity(),stgLotTransactions.getLotNumber(),
                String.valueOf(stgLotTransactions.getExpirationDate()), stgLotTransactions.getWarehouse(), stgLotTransactions.getSubInventory());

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
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved SnTransaction Record  : " + logMessage, logs);

            }
            response = true;
        } catch (Exception e) {
            stgLotTransactions.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved SnTransaction Record"+ logMessage +"; Exception: " + e.getMessage(), logs);
            throw e;
        }
        return response;
    }

    public List<StgLotTransactions> getLotTransactions(String businessUnit, Session session) {
        Criteria cr = session.createCriteria(StgLotTransactions.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        return (List<StgLotTransactions>) cr.list();
    }

    public StgLotTransactions getLotTransactions(Object[] queryResult) {
        String lotNumber = (String) queryResult[19];
        String warehouse = (String) queryResult[2];
        String partNumber = (String) queryResult[3];
        String subInventory = (String) queryResult[3];
        String row = (String) queryResult[11];
        String rack = (String) queryResult[12];
        String bin = (String) queryResult[13];
        String projectId = (String) queryResult[14];
        String taskId = (String) queryResult[15];
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgLotTransactions.class);
        cr.add(Restrictions.eq("lotNumber", lotNumber));
        cr.add(Restrictions.eq("warehouse",warehouse));
        cr.add(Restrictions.eq("partNumber",partNumber));
        cr.add(Restrictions.eq("subInventory",subInventory));
        cr.add(Restrictions.eq("row",row));
        cr.add(Restrictions.eq("rack",rack));
        cr.add(Restrictions.eq("bin",bin));
        cr.add(Restrictions.eq("projectId",projectId));
        cr.add(Restrictions.eq("taskId",taskId));
        return (StgLotTransactions) cr.uniqueResult();

    }

    private void validateLotTransactions(StgLotTransactions lotTransactions, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        lotTransactions.setHostOrganization(lotTransactions.validate("HOST_ORGANIZATION", lotTransactions.getHostOrganization(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setBusinessUnit(lotTransactions.validate("BUSINESS_UNIT", lotTransactions.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setWarehouse(lotTransactions.validate("WAREHOUSE", lotTransactions.getWarehouse(), 8, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setPartNumber(lotTransactions.validate("PART_NUMBER", lotTransactions.getPartNumber(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setPartDesc(lotTransactions.validate("PART_DESC", lotTransactions.getPartDesc(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setPartDesc2(lotTransactions.validate("PART_DESC_2", lotTransactions.getPartDesc2(), 240, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setUnitOfMeasure(lotTransactions.validate("UNIT_OF_MEASURE", lotTransactions.getUnitOfMeasure(), 3, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setPartRevision(lotTransactions.validate("PART_REVISION", lotTransactions.getPartRevision(), 3, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setLocationDescription(lotTransactions.validate("LOCATION_DESCRIPTION", lotTransactions.getLocationDescription(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setRow(lotTransactions.validate("ROW", lotTransactions.getRow(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setRack(lotTransactions.validate("RACK", lotTransactions.getRack(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setBin(lotTransactions.validate("BIN", lotTransactions.getBin(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setProjectId(lotTransactions.validate("PROJECT_ID", lotTransactions.getProjectId(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setTaskId(lotTransactions.validate("TASK_ID", lotTransactions.getTaskId(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setDelimiter(lotTransactions.validate("DELIMITER", lotTransactions.getDelimiter(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setLocator(lotTransactions.validate("LOCATOR", lotTransactions.getLocator(), 204, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setLotNumber(lotTransactions.validate("LOT_NUMBER", lotTransactions.getLotNumber(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setPlanningGroup(lotTransactions.validate("PLANNING_GROUP", lotTransactions.getPlanningGroup(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setTransactionQuantity(lotTransactions.validate("TRANSACTION_QUANTITY", lotTransactions.getTransactionQuantity(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setrStatus(lotTransactions.validate("R_STATUS", lotTransactions.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setTransType(lotTransactions.validate("TRANS_TYPE", lotTransactions.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setHostMrpType(lotTransactions.validate("HOST_MRP_TYPE", lotTransactions.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        lotTransactions.setSubInventory(lotTransactions.validate("SUBINVENTORY", lotTransactions.getSubInventory(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
    }
}
