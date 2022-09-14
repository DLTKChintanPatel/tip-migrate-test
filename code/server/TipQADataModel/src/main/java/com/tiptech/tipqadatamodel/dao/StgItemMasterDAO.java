// LINT_TAG 2D07567B32E67866E7E8C962E2552E519B7A1581234AA4B9020C07CF34678BCD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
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
import java.util.ArrayList;
import java.util.Date;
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

    @Autowired
    private DateUtils dateUtils;
    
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

    public Boolean saveItemMaster(StgItemMaster itemMaster, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        
        
        Session session = sessionFactory.openSession();
        try {
            validateItemMaster(itemMaster, logId, agentInfo, logs);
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved itemMaster: " + itemMaster.getPartNumber() + "; Warehouse: " + itemMaster.getWarehouse() , logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + itemMaster , logs);
            }
            response = true;
        } 
        catch (Exception e) {
            itemMaster.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved itemMaster: " + itemMaster.getPartNumber() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            logger.error("StgItemMasterDAO.saveItemMaster Exception : ", e);
            session.close();
            throw e;
        } finally {
            session.close();
        }
        
        return response;
    }
    private List<String> getPropertiesToSkip(){
        List<String> propertiesToSkip = new ArrayList<>();
        propertiesToSkip.add("hostOrganization");
        return propertiesToSkip;
    }
    private void validateItemMaster(StgItemMaster itemMaster, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(itemMaster, logId, agentInfo, currentTime, logs, getPropertiesToSkip(), null);
        itemMaster.validateAllStringColumns(validationDto);
    }

    public GItemMaster getItemMaster(String businessUnit, String partNumber){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GItemMaster.class);
        cr.add(Restrictions.eq("partNumber", partNumber));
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
    
    public List<GItemMaster> getItemMasterListFromAllCBUByPn(List<String> businessUnitList, String partNumber) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GItemMaster.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("partNumber", partNumber));
        
        return (List<GItemMaster>)  cr.list();
    }
}
