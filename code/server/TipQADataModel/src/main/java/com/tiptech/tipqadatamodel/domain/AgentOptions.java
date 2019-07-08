// LINT_TAG 1A463207CDEAEBBD6C41CE436B03AF438119BCD52B72E273998A4E9E7CE7F574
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

    //Public property only; don't generate getter/setter
    @JsonProperty("TInterfaceAgentOptions.Data")
    //Create only a separate getter getInterfaceAgentOptionsData property (see below)
    public InterfaceAgentOptions interfaceAgentOptions;

    public AgentOptions() {
        
    }

    public InterfaceAgentOptions getInterfaceAgentOptionsData() {
        return interfaceAgentOptions;
    }


    @Override
    public String toString() {
        return "AgentOptions{" + "interfaceAgentOptions=" + interfaceAgentOptions + '}';
    }

}
