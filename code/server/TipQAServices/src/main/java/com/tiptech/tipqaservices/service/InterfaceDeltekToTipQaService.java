// LINT_TAG 7D7F163C5A71B9F34812CC6A4B231A916A28DB0140915B17E9A37D3CE0C20074
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgentStatusDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDeltekToTipQaDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;


/**
 * @author muntasir
 * From Deltek Views to STG_* tables
 */
@Service(value = "InterfaceDeltekToTipQaService")
@Scope("singleton")
public class InterfaceDeltekToTipQaService extends InterfaceDeltekService {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaService.class);
    @Autowired
    InterfaceDAO interfaceDAO;
    @Autowired
    InterfaceToTipQaService interfaceToTipQaService;
    @Autowired
    ProcessAgentService processAgentService;
    @Autowired
    AgentStatusDAO agentStatusDAO;
    @Autowired
    private InterfaceDeltekToTipQaDAO interfaceDeltekToTipQaDAO;

    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {
        interfaceDeltekToTipQaDAO.getEBSConnection();
        return super.processAgent(request);
    }

    @Override
    Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentASL(agentInfo, logId);
    }

    @Override
    Boolean processAgentBom(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentBom(agentInfo, logId);
    }

    @Override
    Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentCommodity(agentInfo, logId);
    }

    @Override
    Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentCustomer(agentInfo, logId);
    }

    @Override
    Boolean processAgentProject(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentProject(agentInfo, logId);
    }

    @Override
    Boolean processAgentItemMaster(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentItemMaster(agentInfo, logId);
    }

    @Override
    Boolean processAgentPoLine(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentPoLine(agentInfo, logId);
    }

    @Override
    Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentReceiver(agentInfo, logId);
    }

    @Override
    Boolean processAgentRouting(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentRouting(agentInfo, logId);
    }

    @Override
    Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentVendor(agentInfo, logId);
    }

    @Override
    Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentWorkOrder(agentInfo, logId, null);
    }

    @Override
    Boolean processAgentDepartment(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentDepartment(agentInfo, logId);
    }

    @Override
    Boolean processAgentOperation(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentOperation(agentInfo, logId);
    }

    @Override
    Boolean processAgentWorkCenter(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentWorkCenter(agentInfo, logId);
    }

    @Override
    Boolean processAgentPersonnel(AgentInfoDTO agentInfo, long logId) throws Exception {
        return interfaceDeltekToTipQaDAO.processAgentPersonnel(agentInfo, logId);
    }
}
