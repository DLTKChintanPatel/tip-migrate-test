// LINT_TAG B63065078290C8A66B472D9B407A3C3385DE497BBE3D735286D2AFA7755864EB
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
    
    @JsonProperty("TAutoSampOptions.Data")
    public TAutoSampOptions autoSampOptions;

    @JsonProperty("TRIRoutingsOptions.Data")
    public TRIRoutingsOptions riRoutingsOptions;
    
    @JsonProperty("TSRMnthRsltOptions.Data")
    public TSRMonthlyResultOptions srMonthlyResultOptions;

    @JsonProperty("TDPMOptions.Data")
    public TDpmResultsOptions dpmResultOptions;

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

    public TDpmResultsOptions getDpmResultOptions() {
        return dpmResultOptions;
    }

    @Override
    public String toString() {
        return "AgentOptions{" + "interfaceAgentOptions=" + interfaceAgentOptions + ", tEmailOptions=" + tEmailOptions + ", tRIRoutingsOptions=" + riRoutingsOptions +", tEscalationOptions=" + tEscalationOptions + ", tRIWarningOptions=" + tRIWarningOptions + '}';
    }

}
