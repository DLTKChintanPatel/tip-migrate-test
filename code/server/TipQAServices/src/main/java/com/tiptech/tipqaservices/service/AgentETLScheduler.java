// LINT_TAG C6C26C09A04E9948BB42C9D7F1CC64829E4769F9DF00FA9EACB4FC4BFECEFE0F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;
import org.springframework.stereotype.Service;

import java.util.Objects;

/**
 * @author mob
 */
@Service(value = "AgentETLScheduler")
@Scope(value = "prototype", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class AgentETLScheduler implements Runnable {

    private final static Logger logger = LogManager.getLogger(AgentETLScheduler.class);

    private final InterfaceOracleToTipQaService oracleToTipQaService;
    private final AgentInfoDTO agentInfo;
    private final AgentProcessRequestDTO agentRequest;

    AgentETLScheduler(
            InterfaceOracleToTipQaService oracleToTipQaService,
            AgentInfoDTO agentInfo,
            AgentProcessRequestDTO agentRequest
    ) {
        this.oracleToTipQaService = oracleToTipQaService;
        this.agentInfo = agentInfo;
        this.agentRequest = agentRequest;
    }

    @Override
    public void run() {
        String debugStr = "Thread: " + Thread.currentThread().getName();

        if (!Objects.isNull(this.agentInfo)) {
            debugStr = debugStr.concat(String.format(" - Host - %s-%s-%s", agentInfo.getBusinessUnit(), agentInfo.getInterfaceType(), agentInfo.getAgentType()));
        }

        logger.debug(debugStr);

        try {
            if (!Objects.isNull(agentRequest) && !Objects.isNull(agentInfo)
                    && EnumTypes.INTERFACE_TYPE.ORACLETOQA.getValue().equals(agentInfo.getInterfaceType())) {
                oracleToTipQaService.processAgent(agentRequest, agentInfo);
                //((InterfaceOracleToTipQaService)backgroundServiceIntfc).processAgent(agentRequest, agentInfo);
            }
        } catch (Exception ex) {
            logger.error(AgentETLScheduler.class.getName() + ": " + ex);
        }
    }


}
