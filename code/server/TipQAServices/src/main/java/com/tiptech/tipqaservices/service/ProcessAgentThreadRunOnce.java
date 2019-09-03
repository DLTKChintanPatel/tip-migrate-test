// LINT_TAG 20FC055FC16BC0A06CE8CFFB53C5CD2EA80B203DE5BA5F85ED9E9658C88EEA7F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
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

    private final InterfaceERPService processHandlerService;
            
    private final AgentProcessRequestDTO agentProcessRequest;
    
    public ProcessAgentThreadRunOnce(AgentProcessRequestDTO agentProcessRequest, InterfaceERPService processHandlerService) {
        this.agentProcessRequest = agentProcessRequest;
        this.processHandlerService = processHandlerService;
    }

    @Override
    public Boolean call() throws Exception {
        Boolean response = false;
        String debugStr = "Thread: " + Thread.currentThread().getName();

        debugStr = debugStr.concat(String.format(" - %s-%s-%s", agentProcessRequest.getBusinessUnit(), agentProcessRequest.getInterfaceType(), agentProcessRequest.getAgentType()));
        logger.debug(debugStr);  

       try {
            response = this.processHandlerService.processAgent(agentProcessRequest);
        }
        catch (Exception ex) {
            logger.error("ProcessAgentThreadService: " + ex);
        }
        return response;
    }

    
}
