// LINT_TAG 7175129ADBBDF36C407DDA0A9AB89264AA98B92B720A83E226BD43B69F86AA6C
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
