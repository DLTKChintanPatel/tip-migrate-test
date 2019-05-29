// LINT_TAG 554501719C1E1075C865E63C916803C997966B7AFA5F03E18F26A30B565D440B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import java.util.Objects;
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
            debugStr = debugStr.concat(String.format(" - %s-%s-%s", agentInfo.getBusinessUnit(), agentInfo.getInterfaceType(), agentInfo.getAgentType()));
        }
        
        System.out.println(debugStr);

        try {
            if (!Objects.isNull(agentRequest) && (!Objects.isNull(agentInfo))) {
                this.interfaceToTipQaService.processAgent(agentRequest, agentInfo);
            }
        }
        catch (Exception ex) {
            System.err.println(ProcessTipQaAgentThreadSchedule.class.getName() + ": " + ex);
        }
    }
    
}
