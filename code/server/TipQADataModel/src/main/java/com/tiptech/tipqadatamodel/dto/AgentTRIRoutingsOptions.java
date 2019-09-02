// LINT_TAG CF1062D90E0B0A7B171EA08C43820A7DEEF0D4ECF35E97B0E5DC37C21BA94212

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.TRIRoutingsOptions;

public class AgentTRIRoutingsOptions {
    @JsonProperty("TRIRoutingsOptions.Data")
    public TRIRoutingsOptions tRIRoutingsOptions;
    


    public AgentTRIRoutingsOptions() {
        
    }

    @Override
    public String toString() {
        return "AgentTRIRoutingsOptions{tRIRoutingsOptions= " + tRIRoutingsOptions +" }";
    }
}
