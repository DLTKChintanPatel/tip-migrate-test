// LINT_TAG 1BB2D21E315C87A8CC3518C702A97086C2AEF17E71812F41624EA5D504B9B426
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

    @JsonProperty("TSRLetterDistOptions.Data")
    public TSRLetterDistributionOptions srLetterDistOptions;

    @JsonProperty("TSRMnthRsltOptions.Data")
    public TSRMonthlyResultOptions srMonthlyResultOptions;

    @JsonProperty("TDPMOptions.Data")
    public TDpmResultsOptions dpmResultOptions;

    @JsonProperty("TLaborDataSyncOptions.Data")
    public TLaborDataSyncOptions laborDataSyncOptions;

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
    
    public TAutoSampOptions getAutoSampOptions() {
        return autoSampOptions;
    }

    public TSRLetterDistributionOptions getSrLetterDistOptions() {
        return srLetterDistOptions;
    }

    public TLaborDataSyncOptions getLaborDataSyncOptions() {
        return laborDataSyncOptions;
    }

    @Override
    public String toString() {
        return "AgentOptions{" + "interfaceAgentOptions=" + interfaceAgentOptions + ", tEmailOptions=" + tEmailOptions + ", tRIRoutingsOptions=" + riRoutingsOptions +", tAutoSampOptions=" + autoSampOptions  +", tEscalationOptions=" + tEscalationOptions + ", tRIWarningOptions=" + tRIWarningOptions + ", srLetterDistOptions=" + srLetterDistOptions + '}';
    }
}
