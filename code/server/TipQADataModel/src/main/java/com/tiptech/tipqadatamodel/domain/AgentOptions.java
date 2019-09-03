// LINT_TAG C2166591CAA2B0513EB59665BCD0646FBD1F7C2BCA03EA8F067518C9DF1072BC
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

    @JsonProperty("TRIRoutingsOptions.Data")
    public TRIRoutingsOptions riRoutingsOptions;
    
    @JsonProperty("TSRMnthRsltOptions.Data")
    public TSRMonthlyResultOptions srMonthlyResultOptions;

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
    
    public TSRMonthlyResultOptions gettSrMonthlyResultOptions() {
        return srMonthlyResultOptions;
    }

    @Override
    public String toString() {
        return "AgentOptions{" + "interfaceAgentOptions=" + interfaceAgentOptions + ", tEmailOptions=" + tEmailOptions + ", tRIRoutingsOptions=" + riRoutingsOptions +", tEscalationOptions=" + tEscalationOptions + '}';
    }

}
