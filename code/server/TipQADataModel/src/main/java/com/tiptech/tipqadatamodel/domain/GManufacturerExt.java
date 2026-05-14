// LINT_TAG 35BB4A4AFD2A71CC8574ADC1E13F85C28EC97958C4A32B1E31B11288890DF36E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author rs
 */
@Entity
@Table(name = "G_MANUFACTURER_EXT")
public class GManufacturerExt extends DomainBase {
    @EmbeddedId
    private GManufacturerExtId gManufacturerExtId;
    @Transient
    private long GManufacturerPk;
    @Column(name = "ISSUING_AGENCY_CODE", length = 40)
    private String issuingAgencyCode;
    @Column(name = "ENTERPRISE_IDENTIFIER", length = 40)
    private String enterpriseIdentifier;
    @Transient
    private String businessUnit;

    public GManufacturerExt() {
        this.gManufacturerExtId = new GManufacturerExtId();
    }

    public GManufacturerExt(long GManufacturerPk, String issuingAgencyCode, String enterpriseIdentifier, String businessUnit) {
        this.GManufacturerPk = GManufacturerPk;
        this.issuingAgencyCode = issuingAgencyCode;
        this.enterpriseIdentifier = enterpriseIdentifier;
        this.businessUnit = businessUnit;
        this.gManufacturerExtId = new GManufacturerExtId();
        this.gManufacturerExtId.setGManufacturerPk(GManufacturerPk);
        this.gManufacturerExtId.setBusinessUnit(businessUnit);
    }

    public GManufacturerExtId getgManufacturerExtId() {
        return gManufacturerExtId;
    }

    public void setgManufacturerExtId(GManufacturerExtId gManufacturerExtId) {
        this.gManufacturerExtId = gManufacturerExtId;
        this.GManufacturerPk = this.gManufacturerExtId.getGManufacturerPk();
        this.businessUnit = this.gManufacturerExtId.getBusinessUnit();
    }

    public long getGManufacturerPk() {
        return GManufacturerPk;
    }

    public void setGManufacturerPk(long GManufacturerPk) {
        this.GManufacturerPk = GManufacturerPk;
        this.gManufacturerExtId.setGManufacturerPk(GManufacturerPk);
    }

    public String getIssuingAgencyCode() {
        return issuingAgencyCode;
    }

    public void setIssuingAgencyCode(String issuingAgencyCode) {
        this.issuingAgencyCode = issuingAgencyCode;
    }

    public String getEnterpriseIdentifier() {
        return enterpriseIdentifier;
    }

    public void setEnterpriseIdentifier(String enterpriseIdentifier) {
        this.enterpriseIdentifier = enterpriseIdentifier;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.gManufacturerExtId.setBusinessUnit(businessUnit);
    }
}