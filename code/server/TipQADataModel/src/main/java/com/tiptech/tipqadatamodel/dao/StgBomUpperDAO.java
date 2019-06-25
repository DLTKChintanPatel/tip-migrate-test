// LINT_TAG A6AFB32928D88A27DCD242F4E425FA2762E435B9EF773E36299FE893D92C7DA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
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
import java.util.List;
import java.util.Objects;

/**
 *
 * @author mob
 */
@Repository(value = "StgBomUpperDAO")
@Transactional
public class StgBomUpperDAO {
    
    final static Logger logger = LogManager.getLogger(StgBomUpperDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    public List<StgBomUpper> getBomUppers(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgBomUpper.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgBomUpper> response = (List<StgBomUpper>) cr.list();
        return response;
    }

    public Boolean saveBomUpper(StgBomUpper bomUpper, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        
        Session session = sessionFactory.openSession();
        try {
            validateBomUpper(bomUpper, logId, agentInfo);
            if (bomUpper.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(bomUpper);
                }
                else{
                    session.update(bomUpper);
                }

                tx.commit();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, 
                        "Saved bomUpper: " + bomUpper.getUlPartNumber());
            }
            response = true;
        } 
        catch (Exception e) {
            bomUpper.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "Saved bomUpper: " + bomUpper.getUlPartNumber() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        } finally {
            session.close();
        }
        
        return response;
    }

    private void validateBomUpper(StgBomUpper bomUpper, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        bomUpper.setUlPartNumber(bomUpper.validate("UL_PART_NUMBER", bomUpper.getUlPartNumber(), 50, true, logId, agentInfo, agentLog));
        bomUpper.setUlPartRev(bomUpper.validate("UL_PART_REV", bomUpper.getUlPartRev(), 6, false, logId, agentInfo, agentLog));
        bomUpper.setBusinessUnit(bomUpper.validate("BUSINESS_UNIT", bomUpper.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        bomUpper.setrStatus(bomUpper.validate("R_STATUS", bomUpper.getrStatus(), 1, true, logId, agentInfo, agentLog));
        bomUpper.setTransType(bomUpper.validate("TRANS_TYPE", bomUpper.getTransType(), 1, true, logId, agentInfo, agentLog));
        bomUpper.setWorkOrder(bomUpper.validate("WORK_ORDER", bomUpper.getWorkOrder(), 50, false, logId, agentInfo, agentLog));
        bomUpper.setAlternate(bomUpper.validate("ALTERNATE", bomUpper.getAlternate(), 10, false, logId, agentInfo, agentLog));
        bomUpper.setHostMrpType(bomUpper.validate("HOST_MRP_TYPE", bomUpper.getHostMrpType(), 20, false, logId, agentInfo, agentLog));
        bomUpper.setHostOrganization(bomUpper.validate("HOST_ORGANIZATION", bomUpper.getHostOrganization(), 10, false, logId, agentInfo, agentLog));

    }
}
