// LINT_TAG 36F4FBDD7DBA995FC4EE83FBD2D57197CBF06D1E6A332C9D3645E3B765E247CE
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
    Boolean processAgentReceiverOut(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceTipQaToOracleDAO.processAgentReceiverOut(interfaceAgentLogDTO);
    }
    
    @Override
    Boolean processAgentMaterialTransactions(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceTipQaToOracleDAO.processAgentMaterialTransactions(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentOperation(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceTipQaToOracleDAO.processAgentOperation(agentInfo, logId);
    }
}
