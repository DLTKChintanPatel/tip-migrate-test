// LINT_TAG 98AD48D1678A0E731B0DBE7DF0BDAE3AB175779129A4D4F326FEDD86FE8D90F8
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
public class PartGroupDTO {
    private long GPartGroupPk;
    private String partGroup;
    private String partGroupDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;

    public long getGPartGroupPk() {
        return GPartGroupPk;
    }

    public void setGPartGroupPk(long GPartGroupPk) {
        this.GPartGroupPk = GPartGroupPk;
    }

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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public String toString() {
        return "PartGroupDTO{" + "GPartGroupPk=" + GPartGroupPk + ", partGroup=" + partGroup + ", partGroupDesc=" + partGroupDesc + ", RStatus=" + RStatus + ", businessUnit=" + businessUnit + '}';
    }
    
    
}
