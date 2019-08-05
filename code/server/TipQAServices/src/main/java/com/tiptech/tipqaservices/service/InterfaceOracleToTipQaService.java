// LINT_TAG 3233124590CACF7EB20022E73021AFBCFB1B7F8D9577993A6133A242A3336654
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgentStatusDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceOracleToTipQaDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;



/**
 * @author mob
 * From Oracle Views to STG_* tables
 */
@Service(value = "InterfaceOracleToTipQaService")
@Scope("singleton")
public class InterfaceOracleToTipQaService extends InterfaceOracleService {

    final static Logger logger = LogManager.getLogger(InterfaceOracleToTipQaService.class);
    @Autowired
    InterfaceDAO interfaceDAO;
    @Autowired
    InterfaceToTipQaService interfaceToTipQaService;
    @Autowired
    ProcessAgentService processAgentService;
    @Autowired
    AgentStatusDAO agentStatusDAO;
    @Autowired
    private InterfaceOracleToTipQaDAO interfaceOracleToTipQaDAO;

    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {
        interfaceOracleToTipQaDAO.getEBSConnection();
        return super.processAgent(request);
    }

    @Override
    Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentASL(agentInfo, logId);
    }

    @Override
    Boolean processAgentBom(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentBom(agentInfo, logId);
    }

    @Override
    Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentCommodity(agentInfo, logId);
    }

    @Override
    Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentCustomer(agentInfo, logId);
    }

    @Override
    Boolean processAgentProject(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentProject(agentInfo, logId);
    }

    @Override
    Boolean processAgentItemMaster(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentItemMaster(agentInfo, logId);
    }

    @Override
    Boolean processAgentPoLine(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentPoLine(agentInfo, logId);
    }

    @Override
    Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentReceiver(agentInfo, logId);
    }

    @Override
    Boolean processAgentRouting(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentRouting(agentInfo, logId);
    }

    @Override
    Boolean processAgentRepairOrder(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentRepairOrder(agentInfo, logId);
    }

    @Override
    Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentVendor(agentInfo, logId);
    }

    @Override
    Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentWorkOrder(agentInfo, logId, null);
    }
}
