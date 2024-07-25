// LINT_TAG F7BC4224BC17539A318174847DFC90243301F66FEEC3EA4BC9645179DC562457
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class FindFormChangeManagementResponseDTO {
    private String cmnumber;
    private String cmSummary;
    private String cmType;
    private String cmStyle;
    private String partNumber;
    private String cmSupplier;
    private String businessUnit;
    private String cmStatus;
    private BigDecimal cmsn;

    public FindFormChangeManagementResponseDTO() {}

    public String getCmnumber() {
        return cmnumber;
    }

    public void setCmnumber(String cmnumber) {
        this.cmnumber = cmnumber;
    }

    public String getCmSummary() {
        return cmSummary;
    }

    public void setCmSummary(String cmSummary) {
        this.cmSummary = cmSummary;
    }

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
    }

    public String getCmStyle() {
        return cmStyle;
    }

    public void setCmStyle(String cmStyle) {
        this.cmStyle = cmStyle;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCmSupplier() {
        return cmSupplier;
    }

    public void setCmSupplier(String cmSupplier) {
        this.cmSupplier = cmSupplier;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCmStatus() {
        return cmStatus;
    }

    public void setCmStatus(String cmStatus) {
        this.cmStatus = cmStatus;
    }

    public BigDecimal getCmsn() {
        return cmsn;
    }

    public void setCmsn(BigDecimal cmsn) {
        this.cmsn = cmsn;
    }
}
