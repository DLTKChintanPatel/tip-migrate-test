// LINT_TAG E9F4B53AF185F2C416296E0B937117020126D5A90440F78C96CA5F58A831DDD4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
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

    private final InterfaceERPService erpToTipQaService;
    private final AgentInfoDTO agentInfo;
    private final AgentProcessRequestDTO agentRequest;

    AgentETLScheduler(
            InterfaceERPService erpToTipQaService,
            AgentInfoDTO agentInfo,
            AgentProcessRequestDTO agentRequest
    ) {
        this.erpToTipQaService = erpToTipQaService;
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
            if (!Objects.isNull(agentRequest) && !Objects.isNull(agentInfo)) {
                erpToTipQaService.processAgent(agentRequest, agentInfo);
            }
        } catch (Exception ex) {
            logger.error(AgentETLScheduler.class.getName() + ": " + ex);
        }
    }


}
