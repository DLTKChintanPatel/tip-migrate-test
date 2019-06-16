// LINT_TAG B7752B0243A1958FE70120EA1D0CE5C7F54518CF807FB525383150BB56DF0EC0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "ProcessTipQaAgentThreadSchedule")
@Scope(value="prototype", proxyMode=ScopedProxyMode.TARGET_CLASS)
public class ProcessTipQaAgentThreadSchedule implements Runnable {
    
    private final static Logger logger = LogManager.getLogger(ProcessTipQaAgentThreadSchedule.class);

    private InterfaceToTipQaService interfaceToTipQaService;
    private AgentInfoDTO agentInfo;
    private AgentProcessRequestDTO agentRequest;
    
    public ProcessTipQaAgentThreadSchedule() {
    }

    @Autowired
    public ProcessTipQaAgentThreadSchedule(InterfaceToTipQaService interfaceToTipQaService, AgentInfoDTO agentInfo, AgentProcessRequestDTO agentRequest) {
        this.interfaceToTipQaService = interfaceToTipQaService;
        this.agentInfo = agentInfo;
        this.agentRequest = agentRequest;
    }

    @Override
    public void run() {
        String debugStr = "Thread: " + Thread.currentThread().getName();
        
        if (!Objects.isNull(this.agentInfo)) {
            debugStr = debugStr.concat(String.format(" - TIPQA - %s-%s-%s", agentInfo.getBusinessUnit(), agentInfo.getInterfaceType(), agentInfo.getAgentType()));
        }
        
        logger.debug(debugStr);  

        try {
            if (!Objects.isNull(agentRequest) && !Objects.isNull(agentInfo)) {
                this.interfaceToTipQaService.processAgent(agentRequest, agentInfo);
            }
        }
        catch (Exception ex) {
            logger.error(ProcessTipQaAgentThreadSchedule.class.getName() + ": " + ex);
        }
    }
    
}
