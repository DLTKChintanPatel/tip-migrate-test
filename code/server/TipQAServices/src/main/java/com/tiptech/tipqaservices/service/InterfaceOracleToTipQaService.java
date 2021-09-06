// LINT_TAG E117952260FF73916ACD53E19D33C9B9D8A4DFE647F853297E922739C540D8CB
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

    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        interfaceOracleToTipQaDAO.getEBSConnection();
        return super.processAgentOnce(request);
    }

    @Override
    Boolean processAgentASL(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentASL(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentBom(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentBom(agentInfo, logId);
    }

    @Override
    Boolean processAgentCommodity(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentCommodity(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentCustomer(agentInfo, logId);
    }

    @Override
    Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentProject(interfaceAgentLogDTO);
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
    Boolean processAgentRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentRepairOrder(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentVendor(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentVendor(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentWorkOrder(agentInfo, logId, null);
    }

    @Override
    Boolean processAgentInventory(AgentInfoDTO agentInfo, long logId) throws Exception {
        return  interfaceOracleToTipQaDAO.processAgentInventory(agentInfo, logId);
    }

    @Override
    Boolean processAgentPoClause(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentPoClause(agentInfo, logId);
    }
}
