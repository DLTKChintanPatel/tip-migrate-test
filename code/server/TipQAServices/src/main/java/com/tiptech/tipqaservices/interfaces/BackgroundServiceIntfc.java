// LINT_TAG BA6083DFDDF031E9494BABF07C813E681B082AE36ECBA6EF67A1322D9199C39B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.interfaces;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;

/**
 *
 * @author mob
 */
public interface BackgroundServiceIntfc {
    
    public Boolean processAgent(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo) throws Exception;
    
}
