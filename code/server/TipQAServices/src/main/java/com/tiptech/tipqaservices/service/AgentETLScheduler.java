// LINT_TAG C27A939E08AD2755053E283F4680905440D7DBA62020CD8576CB7657884ED3B9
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
            if (!Objects.isNull(agentRequest) && !Objects.isNull(agentInfo) && agentRequest.getAgentType() != null) {
                //erpToTipQaService.processAgent(agentRequest, agentInfo);
                erpToTipQaService.processScheduledAgent(agentRequest);
            }
        } catch (Exception ex) {
            ex.printStackTrace();
            logger.error(AgentETLScheduler.class.getName() + " , " + this.agentInfo + " , " + debugStr + ": " + ex, ex);
        }
    }

    @Override
    public String toString() {
        return "AgentETLScheduler{" +
                "erpToTipQaService=" + erpToTipQaService +
                ", agentInfo=" + agentInfo +
                ", agentRequest=" + agentRequest +
                '}';
    }
}
