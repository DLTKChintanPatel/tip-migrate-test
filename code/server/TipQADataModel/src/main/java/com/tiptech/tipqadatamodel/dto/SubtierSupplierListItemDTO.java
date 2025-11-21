// LINT_TAG 96EDA4AF015A31A37618BF5CCD9BFC7C195A0C9BFA75179208E7BD3CAEE576E0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import static java.util.Objects.isNull;

/**
 *
 * @author pkk
 */
public class SubtierSupplierListItemDTO {
    
    private String supplierNumber;
    private String supplierName;
    private String supplierType;
    private String tier;
    private String supplierStatus;
    private String MRPStatus;
    private String parentNumber;
    private String srCategory;
    private String busCode;
    private String toolMfgOnly;
    private String subTierType;
    private String businessUnit;
    private String issuingAgencyCode;
    private String enterpriseIdentifier;
    private long gVendorPk;
    private String siteCode;

    public SubtierSupplierListItemDTO() {};
    
    public SubtierSupplierListItemDTO(Object[] queryResult, String level) {
        this.supplierNumber = (String)queryResult[0];
        this.supplierName = (String)queryResult[1];
        this.supplierType = (String)queryResult[2];
        this.tier = level;
        this.supplierStatus = (String)queryResult[3];
        this.MRPStatus = (String)queryResult[4];
        this.parentNumber = (String)queryResult[5];
        this.srCategory = (String)queryResult[6];
        this.busCode = (String)queryResult[7];
        this.toolMfgOnly = (String)queryResult[8];
        this.subTierType = (String)queryResult[9];
        this.businessUnit = (String)queryResult[10];
        this.issuingAgencyCode = (String)queryResult[11];
        this.enterpriseIdentifier = (String)queryResult[12];
        if (!isNull(queryResult[13])) {
            this.gVendorPk = ((BigDecimal)queryResult[13]).longValue();
        }
        this.siteCode = (String)queryResult[14];
    };

    @Override
    public int hashCode() {
        int result = super.hashCode();
        result = 31 * result + (supplierNumber != null ? supplierNumber.hashCode() : 0);
        result = 31 * result + (siteCode != null ? siteCode.hashCode() : 0);
        result = 31 * result + (int) (gVendorPk ^ (gVendorPk >>> 32));
        return result;
    }
    
    @Override
    public boolean equals(Object obj) {
        SubtierSupplierListItemDTO dto = (SubtierSupplierListItemDTO)obj;
        if ( ! StringHelper.areEqual(this.supplierNumber, dto.getSupplierNumber()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.supplierName, dto.getSupplierName()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.supplierType, dto.getSupplierType()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.tier, dto.getTier()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.supplierStatus, dto.getSupplierStatus()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.MRPStatus, dto.getMRPStatus()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.parentNumber, dto.getParentNumber()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.srCategory, dto.getSrCategory()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.busCode, dto.getBusCode()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.toolMfgOnly, dto.getToolMfgOnly()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.subTierType, dto.getSubTierType()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.businessUnit, dto.getBusinessUnit()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.issuingAgencyCode, dto.getIssuingAgencyCode()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.enterpriseIdentifier, dto.getEnterpriseIdentifier()) ) {
            return false;
        }
        if ( this.gVendorPk != (dto.getgVendorPk()) ) {
            return false;
        }
        if ( ! StringHelper.areEqual(this.siteCode, dto.getSiteCode()) ) {
            return false;
        }
        return true;
    }
    
    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public String getTier() {
        return tier;
    }

    public void setTier(String tier) {
        this.tier = tier;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getMRPStatus() {
        return MRPStatus;
    }

    public void setMRPStatus(String MRPStatus) {
        this.MRPStatus = MRPStatus;
    }

    public String getParentNumber() {
        return parentNumber;
    }

    public void setParentNumber(String parentType) {
        this.parentNumber = parentType;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getBusCode() {
        return busCode;
    }

    public void setBusCode(String busCode) {
        this.busCode = busCode;
    }

    public String getToolMfgOnly() {
        return toolMfgOnly;
    }

    public void setToolMfgOnly(String toolMfgOnly) {
        this.toolMfgOnly = toolMfgOnly;
    }

    public String getSubTierType() {
        return subTierType;
    }

    public void setSubTierType(String subTierType) {
        this.subTierType = subTierType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public long getgVendorPk() {
        return gVendorPk;
    }

    public void setgVendorPk(long gVendorPk) {
        this.gVendorPk = gVendorPk;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }


}
