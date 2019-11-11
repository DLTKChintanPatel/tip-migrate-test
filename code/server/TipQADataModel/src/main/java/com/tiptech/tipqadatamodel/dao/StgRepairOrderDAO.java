// LINT_TAG 154195AF11E8D76C2F5FB161C6FCEC7BA42006528CAB45B9DB91B0C0B1DF03CF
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
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;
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

/**
 *
 * @author mob
 */
@Repository(value = "StgRepairOrderDAO")
@Transactional
public class StgRepairOrderDAO {
    
    final static Logger logger = LogManager.getLogger(StgRepairOrderDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;
    
    public GRepairOrders getRepairOrder(String businessUnit, String repairNumber){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GRepairOrders.class);
        cr.add(Restrictions.eq("repairNumber", repairNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GRepairOrders repairOrder = (GRepairOrders) cr.uniqueResult();   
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
        Criteria cr = session.createCriteria(StgRepairOrder.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("transType", "A"));
        List<StgRepairOrder> response = (List<StgRepairOrder>) cr.list();
        return response;
    }
     
    private void validateRepairOrder(StgRepairOrder repairOrder, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        repairOrder.setRepairNumber(repairOrder.validate("REPAIR_NUMBER",repairOrder.getRepairNumber(),30, true, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setWorkOrder(repairOrder.validate("WORK_ORDER",repairOrder.getWorkOrder(),50, true, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setPartNumber(repairOrder.validate("PART_NUMBER",repairOrder.getPartNumber(),50, true, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setPartRevision(repairOrder.validate("PART_REVISION",repairOrder.getPartRevision(),10, false, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setSerialNumber(repairOrder.validate("SERIAL_NUMBER",repairOrder.getSerialNumber(),40, false, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setProblemDescription(repairOrder.validate("PROBLEM_DESCRIPTION",repairOrder.getProblemDescription(),80, false, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setCustomerNumber(repairOrder.validate("CUSTOMER_NUMBER",repairOrder.getCustomerNumber(),30, false, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setServiceRequestNumber(repairOrder.validate("SERVICE_REQUEST_NUMBER",repairOrder.getServiceRequestNumber(),64, false, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setRequestType(repairOrder.validate("REQUEST_TYPE",repairOrder.getRequestType(),90, false, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setUnitOfMeasure(repairOrder.validate("UNIT_OF_MEASURE",repairOrder.getUnitOfMeasure(),3, false, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setBusinessUnit(repairOrder.validate("BUSINESS_UNIT",repairOrder.getBusinessUnit(),3, true, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setrStatus(repairOrder.validate("R_STATUS",repairOrder.getrStatus(),1, true, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setTransType(repairOrder.validate("TRANS_TYPE",repairOrder.getTransType(),1, true, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setHostMrpType(repairOrder.validate("HOST_MRP_TYPE",repairOrder.getHostMrpType(),12, false, logId, agentInfo, agentLog, currentTime, logs));
        repairOrder.setHostOrganization(repairOrder.validate("HOST_ORGANIZATION",repairOrder.getHostOrganization(),10, false, logId, agentInfo, agentLog, currentTime, logs));
 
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved repairOrder: " + repairOrder.getRepairNumber(), logs);
            }
            response = true;
        } 
        catch (Exception e) {
            repairOrder.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
