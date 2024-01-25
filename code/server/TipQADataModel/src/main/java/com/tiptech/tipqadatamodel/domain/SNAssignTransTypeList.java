// LINT_TAG EA54B8F9B16D0B145FBF87BED9565CA0F63265DBEFBEAD7ABAD88CD5374FD36E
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
public class SNAssignTransTypeList {
    
    @JsonProperty("InvOrg")
    public String invOrg;
    
    @JsonProperty("WIPOperation")
    public String wipOperation;
    
    @JsonProperty("WIPTransType")
    public String wipTransType;
    
    @JsonProperty("SNAssignOperation")
    public String snAssignOperation;
    
    @JsonProperty("RSTATUS")
    public String rStatus;

    @Override
    public String toString() {
        return "SNAssignTransTypeList{" + "invOrg=" + invOrg + ", wipOperation=" + wipOperation + ", wipTransType=" + wipTransType + ", snAssignOperation=" + snAssignOperation + ", rStatus=" + rStatus + '}';
    }
    
}
