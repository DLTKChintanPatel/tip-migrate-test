// LINT_TAG F73C488360B43444DA0E4F8A89B337C7CF4E649317707A1F2D098BBD1422E065
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import java.util.Objects;
import java.util.concurrent.Callable;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "ProcessAgentThreadRunOnce")
@Scope(value="prototype", proxyMode=ScopedProxyMode.TARGET_CLASS)
public class ProcessAgentThreadRunOnce implements Callable<Boolean> {

    final static Logger logger = LogManager.getLogger(InterfaceOracleToTipQaService.class);

    private InterfaceOracleToTipQaService interfaceOracleToTipQaService;
            
    private AgentProcessRequestDTO agentProcessRequest;
    private AgentInfoDTO agentInfo;
    
    public ProcessAgentThreadRunOnce() {
    }
    
    public ProcessAgentThreadRunOnce(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo, InterfaceOracleToTipQaService interfaceOracleToTipQaService) {
        this.agentProcessRequest = agentProcessRequest;
        this.agentInfo = agentInfo;
        this.interfaceOracleToTipQaService = interfaceOracleToTipQaService;
    }

    @Override
    public Boolean call() throws Exception {
        Boolean response = false;
        String debugStr = "Thread: " + Thread.currentThread().getName();
        if (!Objects.isNull(agentInfo)) {
            debugStr = debugStr.concat(String.format(" - %s-%s-%s", agentInfo.getBusinessUnit(), agentInfo.getInterfaceType(), agentInfo.getAgentType()));
        }
        logger.debug(debugStr);  

       try {
            response = this.interfaceOracleToTipQaService.processAgent(agentProcessRequest, agentInfo);
        }
        catch (Exception ex) {
            logger.error("ProcessAgentThreadService: " + ex);
        }
        return response;
    }

    
}
