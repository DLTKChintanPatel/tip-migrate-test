// LINT_TAG D476FEED641CE97E418422B4C886C71680F10D444161769EDA0AD345684EC62C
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
    
    @JsonProperty("TEscalationOptions.Data")
    public TEscalationOptions tEscalationOptions;
    
    @JsonProperty("TPODetailOptions.Data")
    public TPODetailOptions poDetailOptions;

    public AgentOptions() {
        
    }

    public InterfaceAgentOptions getInterfaceAgentOptionsData() {
        return interfaceAgentOptions;
    }

    public TPODetailOptions getPoDetailOptionsData() {
        return poDetailOptions;
    }

    @Override
    public String toString() {
        return "AgentOptions{" + "interfaceAgentOptions=" + interfaceAgentOptions + ", tEmailOptions=" + tEmailOptions + ", tEscalationOptions=" + tEscalationOptions + '}';
    }

}
