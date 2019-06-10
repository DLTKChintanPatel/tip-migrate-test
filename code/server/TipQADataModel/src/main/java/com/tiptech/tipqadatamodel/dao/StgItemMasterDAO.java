// LINT_TAG 6575F8C2722644E651A6CD3C566ADE380F3260304D8B0682487907262F781808
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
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
@Repository(value = "StgItemMasterDAO")
@Transactional
public class StgItemMasterDAO {
    
    final static Logger logger = LogManager.getLogger(StgItemMasterDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;
    
    public List<StgItemMaster> getItemMasters(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgItemMaster.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgItemMaster> response = (List<StgItemMaster>) cr.list();
        return response;
    }

    public Boolean saveItemMaster(StgItemMaster itemMaster, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        
        Session session = sessionFactory.openSession();
        try {
            validateItemMaster(itemMaster, logId, agentInfo);
            if (itemMaster.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(itemMaster);
                }
                else{
                    session.update(itemMaster);
                }

                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, 
                        "Saved itemMaster: " + itemMaster.getPartNumber());
            }
            response = true;
        } 
        catch (Exception e) {
            itemMaster.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "Saved itemMaster: " + itemMaster.getPartNumber() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
        return response;
    }

    private void validateItemMaster(StgItemMaster itemMaster, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
        itemMaster.setPartNumber(itemMaster.validate("PART_NUMBER", itemMaster.getPartNumber(), 50, true, logId, agentInfo, agentLog));
        itemMaster.setrStatus(itemMaster.validate("R_STATUS", itemMaster.getrStatus(), 1, true, logId, agentInfo, agentLog));

    }
    
    public GItemMaster getItemMaster(String businessUnit, String partNumber){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GItemMaster.class);
        cr.add(Restrictions.eq("invCode", partNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GItemMaster itemMaster = (GItemMaster) cr.uniqueResult();
        if (Objects.isNull(itemMaster)) {
            itemMaster = new GItemMaster();
            itemMaster.setPartNumber(partNumber);
            itemMaster.setBusinessUnit(businessUnit);

            //defaults for new record
            itemMaster.setRStatus("A");
        }
        return itemMaster;
    }
}
