// LINT_TAG 4FA11E8BE682DF542BFF7DFE05E00C7DFAE8B97A15186E795CC4CACDC5149E33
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
import java.util.Arrays;

/**
 *
 * @author mob
 */
@Repository(value = "StgItemMasterDAO")
@Transactional
public class StgItemMasterDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(StgItemMasterDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgItemMaster> getItemMasters(String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgItemMaster.class, conditions);
    }

    public Boolean saveItemMaster(StgItemMaster itemMaster, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        return saveItemMaster(itemMaster, isNewRecord, logId, agentInfo, logs, false);
    }

    public Boolean saveItemMaster(StgItemMaster itemMaster, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs, boolean isValidated) throws Exception {
        Boolean response = false;
        Transaction tx = null;


        Session session = sessionFactory.openSession();
        try {
            if(!isValidated) {
                validateItemMaster(itemMaster, logId, agentInfo, logs);
            }

            if (itemMaster.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(itemMaster);
                }
                else {
                    session.update(itemMaster);
                }

                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved itemMaster: " + itemMaster.getPartNumber() + "; Warehouse: " + itemMaster.getWarehouse() , logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + itemMaster , logs);
            } else if (!isNewRecord) {
                itemMaster.setrStatus("E");

                tx = session.beginTransaction();
                tx.setTimeout(1000);

                session.update(itemMaster);

                tx.commit();
            }

            response = true;
        }
        catch (Exception e) {
            itemMaster.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
    public void validateItemMaster(StgItemMaster itemMaster, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(itemMaster, logId, agentInfo, currentTime, logs, getPropertiesToSkip(), null);
        itemMaster.validateAllStringColumns(validationDto);
    }

    public GItemMaster getItemMaster(String businessUnit, String partNumber){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GItemMaster itemMaster = querySingle(GItemMaster.class, conditions);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        return queryList(GItemMaster.class, conditions);
    }
}
