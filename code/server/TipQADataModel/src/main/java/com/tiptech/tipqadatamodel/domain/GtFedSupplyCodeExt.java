// LINT_TAG 8F9009A66F8144765EB7657B18855BC56CE9D4EABC721EC973A0102ED7E832B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author rs
 */
public class GtFedSupplyCodeExt extends DomainBase {
    private GtFedSupplyCodeExtId gtFedSupplyCodeExtId;
    private String fedSupplyCode;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String businessUnit;

    public GtFedSupplyCodeExt() {
        this.gtFedSupplyCodeExtId = new GtFedSupplyCodeExtId();
    }

    public GtFedSupplyCodeExt(String fedSupplyCode, String revisedBy, Date dateRevised, String businessUnit) {
        this.fedSupplyCode = fedSupplyCode;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
        this.gtFedSupplyCodeExtId = new GtFedSupplyCodeExtId(fedSupplyCode, businessUnit);
    }

    public GtFedSupplyCodeExtId getGtFedSupplyCodeExtId() {
        return gtFedSupplyCodeExtId;
    }

    public void setGtFedSupplyCodeExtId(GtFedSupplyCodeExtId gtFedSupplyCodeExtId) {
        this.gtFedSupplyCodeExtId = gtFedSupplyCodeExtId;
        this.fedSupplyCode = this.gtFedSupplyCodeExtId.getFedSupplyCode();
        this.businessUnit = this.gtFedSupplyCodeExtId.getBusinessUnit();
    }

    public String getFedSupplyCode() {
        return fedSupplyCode;
    }

    public void setFedSupplyCode(String fedSupplyCode) {
        this.fedSupplyCode = fedSupplyCode;
        this.gtFedSupplyCodeExtId.setFedSupplyCode(fedSupplyCode);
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.gtFedSupplyCodeExtId.setBusinessUnit(businessUnit);
    }
}
