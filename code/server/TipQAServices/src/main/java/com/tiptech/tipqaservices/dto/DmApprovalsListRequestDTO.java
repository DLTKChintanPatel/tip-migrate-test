// LINT_TAG 944C5B0E34F1DDACB3A7F54F907152C045B82F6C04D0E5D30DEB396521D93981
package com.tiptech.tipqaservices.dto;

public class DmApprovalsListRequestDTO {
    private Long dmsn;
    private String businessUnit;

    public Long getdmsn() {
        return dmsn;
    }

    public void setdmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "NC Approvals List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "NcApprovalsListRequestDTO{" + "dmsn=" + dmsn + ", businessUnit=" + businessUnit + '}';
    }
}
