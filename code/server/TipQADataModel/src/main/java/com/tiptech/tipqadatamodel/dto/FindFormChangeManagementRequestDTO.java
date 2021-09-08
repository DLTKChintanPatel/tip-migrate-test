// LINT_TAG BC4400569966E25FB07C1D9843CB1F71F9670B3EBD76271CE3034D7DEE28F96E

package com.tiptech.tipqadatamodel.dto;

public class FindFormChangeManagementRequestDTO extends BaseRequestDTO {
    private String cmnumber;
    private String cmSummary;
    private String cmType;
    private String cmStyle;
    private String mfgPartNumber;
    private String cmSupplier;
    private String businessUnit;

    public FindFormChangeManagementRequestDTO() {}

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

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getCmSupplier() {
        return cmSupplier;
    }

    public void setCmSupplier(String cmSupplier) {
        this.cmSupplier = cmSupplier;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
