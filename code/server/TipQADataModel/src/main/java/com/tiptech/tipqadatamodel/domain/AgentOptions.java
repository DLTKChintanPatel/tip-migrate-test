// LINT_TAG E64BAFC4ADA2A292FEC38584D5E6019620FBF69FE93909E87368A9DC3C7B7D2F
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
    
    //TRIWarningOptions.Data
    @JsonProperty("TRIWarningOptions.Data")
    public TRIWarningOptions tRIWarningOptions;
    
    @JsonProperty("TPODetailOptions.Data")
    public TPODetailOptions poDetailOptions;

    @JsonProperty("TRIRoutingsOptions.Data")
    public TRIRoutingsOptions riRoutingsOptions;
    
    public AgentOptions() {
        
    }

    public InterfaceAgentOptions getInterfaceAgentOptionsData() {
        return interfaceAgentOptions;
    }

    public TPODetailOptions getPoDetailOptionsData() {
        return poDetailOptions;
    }

    public TRIRoutingsOptions gettRiRoutingsOptions() {
        return riRoutingsOptions;
    }

    @Override
    public String toString() {
        return "AgentOptions{" + "interfaceAgentOptions=" + interfaceAgentOptions + ", tEmailOptions=" + tEmailOptions + ", tRIRoutingsOptions=" + riRoutingsOptions +", tEscalationOptions=" + tEscalationOptions + ", tRIWarningOptions=" + tRIWarningOptions + '}';
    }

}
