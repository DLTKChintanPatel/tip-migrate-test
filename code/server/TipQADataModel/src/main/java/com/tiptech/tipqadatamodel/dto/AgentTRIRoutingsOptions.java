// LINT_TAG 3449398B2B10D3D4B7725F8A1B1B944C24B366CDD91598314103927D07C1AC23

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
