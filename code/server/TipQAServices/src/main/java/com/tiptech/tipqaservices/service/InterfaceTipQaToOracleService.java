// LINT_TAG 48EDDD6F6FE586485A49D616EB3BE9205E60CA8FCC077A21C176C6374BF7F697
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
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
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

    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        interfaceTipQaToOracleDAO.getEBSConnection();
        return super.processAgentOnce(request);
    }

    @Override
    Boolean processAgentASL(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceTipQaToOracleDAO.processAgentASL(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentReceiverOut(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceTipQaToOracleDAO.processAgentReceiverOut(agentInfo, logId);
    }
    
    @Override
    Boolean processAgentMaterialTransactions(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceTipQaToOracleDAO.processAgentMaterialTransactions(agentInfo, logId);
    }

    @Override
    Boolean processAgentOperation(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceTipQaToOracleDAO.processAgentOperation(agentInfo, logId);
    }
}
