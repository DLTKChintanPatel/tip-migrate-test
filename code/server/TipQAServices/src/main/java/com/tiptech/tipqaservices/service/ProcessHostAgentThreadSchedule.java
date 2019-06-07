// LINT_TAG 680F119098C0E335BC1E9CC35BF6DA8083E73746CB0DCC1B8EC8E0335C99F84
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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
@Service(value = "ProcessHostAgentThreadSchedule")
@Scope(value="prototype", proxyMode=ScopedProxyMode.TARGET_CLASS)
public class ProcessHostAgentThreadSchedule implements Runnable {
    
    private final static Logger logger = LogManager.getLogger(ProcessHostAgentThreadSchedule.class);
    
    private InterfaceOracleToTipQaService interfaceOracleToTipQaService;
    //private BackgroundServiceIntfc backgroundServiceIntfc;
    private AgentInfoDTO agentInfo;
    private AgentProcessRequestDTO agentRequest;

    public ProcessHostAgentThreadSchedule() {
    }

    @Autowired
    public ProcessHostAgentThreadSchedule(InterfaceOracleToTipQaService interfaceOracleToTipQaService, AgentInfoDTO agentInfo, AgentProcessRequestDTO agentRequest) {
        this.interfaceOracleToTipQaService = interfaceOracleToTipQaService;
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
                    interfaceOracleToTipQaService.processAgent(agentRequest, agentInfo);
                    //((InterfaceOracleToTipQaService)backgroundServiceIntfc).processAgent(agentRequest, agentInfo);
            }
        }
        catch (Exception ex) {
            logger.error(ProcessHostAgentThreadSchedule.class.getName() + ": " + ex);
        }
    }
    
    
}
