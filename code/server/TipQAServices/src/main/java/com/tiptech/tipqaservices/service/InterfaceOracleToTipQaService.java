// LINT_TAG 2E801F3B854C2B4441A2E2227F832C3A9E690324E30268C4537E2237ED51052B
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
    Boolean processAgentCustomer(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentCustomer(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentProject(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentItemMaster(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentPoLine(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentPoLine(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentReceiver(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentReceiver(interfaceAgentLogDTO);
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
    Boolean processAgentInventory(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return  interfaceOracleToTipQaDAO.processAgentInventory(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentPoClause(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return interfaceOracleToTipQaDAO.processAgentPoClause(interfaceAgentLogDTO);
    }
}
