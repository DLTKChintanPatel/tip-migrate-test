// LINT_TAG D8CB19A86D3C183E16202F654B7A5F5146CB7C37245AAB0D1A0F02A272DBDF27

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
