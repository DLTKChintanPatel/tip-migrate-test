// LINT_TAG 661A4A48D99504C20EF8CAD069483A6829797BA37FB12911E496F50E8DEF2233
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
import java.util.Date;
import java.util.List;
import java.util.Objects;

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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved repairOrder: " + repairOrder.getRepairNumber(), logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + repairOrder, logs);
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
