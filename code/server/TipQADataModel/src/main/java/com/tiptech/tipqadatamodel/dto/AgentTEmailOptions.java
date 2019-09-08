// LINT_TAG 8BE0CE18CCAE266BE868F5D30C7497850A9949F97CC161F29719CB3EEDC4345C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;

public class AgentTEmailOptions {
    
    @JsonProperty("TEmailOptions.Data")
    public TEmailOptions tEmailOptions;
    


    public AgentTEmailOptions() {
        
    }

    @Override
    public String toString() {
        return "AgentTEmailOptions{tEmailOptions= " + tEmailOptions+" }";
    }
}
