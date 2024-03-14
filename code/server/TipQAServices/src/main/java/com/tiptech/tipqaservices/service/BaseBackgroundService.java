// LINT_TAG 4C9D286FCE6BECE197DBCC99CAC4C82E79CF996E6515626C7857F3A6D0187ADD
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
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "BaseBackgroundService")
@Scope("singleton")
public class BaseBackgroundService /*implements BackgroundServiceIntfc*/ {
    
    final static Logger logger = LogManager.getLogger(BaseBackgroundService.class);
    
    //@Override
    public Boolean processAgent(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo) throws Exception {
        
        return true;
    }
       
}
