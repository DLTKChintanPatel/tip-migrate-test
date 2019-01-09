// LINT_TAG A52F149B50B3713166B539D68CF88A575A9D30709E9944FEE037FD28D1FD2C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author rs
 */
public class GManufacturerExt extends DomainBase {
    private long GManufacturerPk;
    private String issuingAgencyCode;
    private String enterpriseIdentifier;
    private String businessUnit;

    public GManufacturerExt() {
    }

    public GManufacturerExt(long GManufacturerPk, String issuingAgencyCode, String enterpriseIdentifier, String businessUnit) {
        this.GManufacturerPk = GManufacturerPk;
        this.issuingAgencyCode = issuingAgencyCode;
        this.enterpriseIdentifier = enterpriseIdentifier;
        this.businessUnit = businessUnit;
    }

    public long getGManufacturerPk() {
        return GManufacturerPk;
    }

    public void setGManufacturerPk(long GManufacturerPk) {
        this.GManufacturerPk = GManufacturerPk;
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
    }
}
