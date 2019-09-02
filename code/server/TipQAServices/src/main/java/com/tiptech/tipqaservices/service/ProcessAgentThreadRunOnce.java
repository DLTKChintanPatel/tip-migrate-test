// LINT_TAG A3E170ED5FB7F612D658A7951812AB08E86A0EFB7A4616EAD5486D0632BD0D77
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
