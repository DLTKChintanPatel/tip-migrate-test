// LINT_TAG 58175E742AA0BD91E5B6132BABD4272549F2ACB404302C1682FD5FBE73ADBC02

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
