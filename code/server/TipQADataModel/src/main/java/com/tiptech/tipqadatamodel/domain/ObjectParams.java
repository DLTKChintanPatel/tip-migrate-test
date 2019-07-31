// LINT_TAG F0966619972A2C676929B53324B6D6588ECE47DD5E80A4F76CF2F3B0C0D0935A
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
