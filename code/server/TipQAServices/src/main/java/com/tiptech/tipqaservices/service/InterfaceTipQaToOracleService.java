// LINT_TAG 7F9DEE5CF3FC483FD5CCF75DF7A62426246792F0A89B78E682ECC3B251AA0FA2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgentStatusDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceTipQaToOracleDAO;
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
@Service(value = "InterfaceTipQaToOracleService")
@Scope("singleton")
public class InterfaceTipQaToOracleService extends InterfaceOracleService {

    final static Logger logger = LogManager.getLogger(InterfaceTipQaToOracleService.class);
    @Autowired
    InterfaceDAO interfaceDAO;
    @Autowired
    InterfaceToTipQaService interfaceToTipQaService;
    @Autowired
    ProcessAgentService processAgentService;
    @Autowired
    AgentStatusDAO agentStatusDAO;
    @Autowired
    private InterfaceTipQaToOracleDAO interfaceTipQaToOracleDAO;

    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {
        interfaceTipQaToOracleDAO.getEBSConnection();
        return super.processAgent(request);
    }

    @Override
    Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceTipQaToOracleDAO.processAgentASL(agentInfo, logId);
    }

    @Override
    Boolean processAgentReceiverOut(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceTipQaToOracleDAO.processAgentReceiverOut(agentInfo, logId);
    }
}
