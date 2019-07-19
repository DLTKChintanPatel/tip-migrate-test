// LINT_TAG B3E5441EFE95E2ADFB3D20BAD34F396F8CDC45FE62DDC39B0147A0F9F7524E62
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
public class SAPSystems {
    
    @JsonProperty("SystemId")
    public int systemId;

    @JsonProperty("SystemName")
    public String systemName;

    @JsonProperty("Description")
    public String description;
    
    @JsonProperty("RStatus")
    public String rStatus;

    @JsonProperty("SAPConnection")
    public SAPConnection sapConnection;
    
}
