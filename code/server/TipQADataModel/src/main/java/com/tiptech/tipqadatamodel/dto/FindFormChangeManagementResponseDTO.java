// LINT_TAG 3D011A52622BCE003CD61666B6942DE509D7EA8E150DF381B37A1E91F7EF44E8
package com.tiptech.tipqadatamodel.dto;

public class FindFormChangeManagementResponseDTO {
    private String cmnumber;
    private String cmSummary;
    private String cmType;
    private String cmStyle;
    private String partNumber;
    private String cmSupplier;
    private String businessUnit;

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
}
