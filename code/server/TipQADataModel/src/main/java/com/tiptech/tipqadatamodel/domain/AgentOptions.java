// LINT_TAG 91B6BE0EE49AEE8D8830665BF29021DFCA55DDED627DE8418357E33404717B56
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
    
    @JsonProperty("TEmailOptions.Data")
    public TEmailOptions tEmailOptions;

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
