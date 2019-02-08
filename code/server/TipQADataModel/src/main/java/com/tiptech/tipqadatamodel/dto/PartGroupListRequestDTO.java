// LINT_TAG CA86F00F66F9138EB586C42B4DF9D66AF1A89EB552EE5E837AFAB6902365EAF9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author rs
 */
public class PartGroupListRequestDTO extends BaseRequestDTO{
    private String partGroup;
    private String partGroupDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String clauseCode;

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getPartGroupDesc() {
        return partGroupDesc;
    }

    public void setPartGroupDesc(String partGroupDesc) {
        this.partGroupDesc = partGroupDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    @Override
    public String toString() {
        return "PartGroupListRequestDTO{" + "partGroup=" + partGroup + ", partGroupDesc=" + partGroupDesc + ", RStatus=" + RStatus + ", clauseCode=" + clauseCode + '}';
    }
    
}
