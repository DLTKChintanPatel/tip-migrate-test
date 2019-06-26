// LINT_TAG B94D95161B46B1DE7581CB853986465ADFE718EEEE17A682671C423170BBC8AE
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
