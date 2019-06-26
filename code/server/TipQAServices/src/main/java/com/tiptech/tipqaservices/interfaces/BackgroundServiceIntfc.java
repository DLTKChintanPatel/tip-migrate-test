// LINT_TAG 26B84DBE9517F09DFA03FE17EF11A71C9CD3DAC7113E37BF04E0EBA1EF313895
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
