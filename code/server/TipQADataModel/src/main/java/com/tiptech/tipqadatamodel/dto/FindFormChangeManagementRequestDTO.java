// LINT_TAG 517A18BAACA33C5D3BD3166CAC67BB248FD7261FDC74A4A3AB85AA562DEFB6FE

package com.tiptech.tipqadatamodel.dto;

public class FindFormChangeManagementRequestDTO extends BaseRequestDTO {
    private String cmnumber;
    private String cmSummary;
    private String cmType;
    private String cmStyle;
    private String partNumber;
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

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
