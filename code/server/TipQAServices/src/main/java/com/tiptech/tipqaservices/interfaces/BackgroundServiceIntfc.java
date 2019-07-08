// LINT_TAG 35C91EE1422689AC2EFCCEB69C5B26BC21F62441C74A794FF8410F9686A5329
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
