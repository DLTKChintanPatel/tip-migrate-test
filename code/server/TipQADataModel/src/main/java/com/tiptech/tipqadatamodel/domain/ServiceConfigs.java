// LINT_TAG DE14B7A8F7B82D4F544CD57EFDBACA96EFBCF0E73195C39DC5CD3A30996947FD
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
public class ServiceConfigs {
    
    @JsonProperty("SystemId")
    public int systemId;
    
    @JsonProperty("ConfigId")
    public int configId;
    
    @JsonProperty("ServiceType")
    public String serviceType;
    
    @JsonProperty("AgentObject")
    public String agentObject;
    
    @JsonProperty("HostOrganization")
    public String hostOrganization;
    
    @JsonProperty("FactoryCode")
    public String factoryCode;
    
    @JsonProperty("PurchOrganization")
    public String purchOrganization;
    
    @JsonProperty("BusinessUnit")
    public String businessUnit;
    
    @JsonProperty("RSTATUS")
    public String rStatus;

    @JsonProperty("ObjectParams")
    public ObjectParams objectParams;
    
    @JsonProperty("ObjectParamsStr")
    public String objectParamsStr;
    
}
