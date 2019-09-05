// LINT_TAG 928EDD8D95D384BFF9EB806CE70741A516139C9D050252D2FA7CBB416D8845C9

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
