// LINT_TAG 527EAC503CCB2AB8DBB190031723A0B3CE39727FA023FA149874032278D57E21
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author mob
 */
public class AgentOptions {

    @JsonProperty("TInterfaceAgentOptions.Data")
    public InterfaceAgentOptions interfaceAgentOptions;

    public AgentOptions() {
        
    }

    @Override
    public String toString() {
        return "AgentOptions{" + "interfaceAgentOptions=" + interfaceAgentOptions + '}';
    }

}
