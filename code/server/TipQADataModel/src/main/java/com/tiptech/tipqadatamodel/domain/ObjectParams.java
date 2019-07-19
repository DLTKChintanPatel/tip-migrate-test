// LINT_TAG 653FEA11E55FF5641669EF34F4BAE0B7BFEEFDACD91D4F01B810D04AEB77ABAD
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
public class ObjectParams {
    
    @JsonProperty("ConfigId")
    public int configId;
    
    @JsonProperty("BusinessUnit")
    public String businessUnit;
    
    @JsonProperty("InspectInTIPQA")
    public Boolean inspectInTIPQA;
    
    @JsonProperty("TogglePOInspRequired")
    public Boolean togglePOInspRequired;
    
}
