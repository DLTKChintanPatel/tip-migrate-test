// LINT_TAG 63882553D1649CA2C6AB05BC9A0F25EBE203526418FD7348702967233E8EA24E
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
