// LINT_TAG 7BB96DE8E63E6881FB1F850BEBF6C5FDF542F5A3359B16EAFDEBD18B0600F1DF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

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
    private String revisedBy;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateRevised;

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

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    @Override
    public String toString() {
        return "PartGroupDTO{" + "GPartGroupPk=" + GPartGroupPk + ", partGroup=" + partGroup + ", partGroupDesc=" + partGroupDesc + ", RStatus=" + RStatus + ", businessUnit=" + businessUnit + '}';
    }
    
    
}
