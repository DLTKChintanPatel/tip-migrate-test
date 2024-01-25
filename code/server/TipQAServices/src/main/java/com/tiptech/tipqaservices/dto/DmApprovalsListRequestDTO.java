// LINT_TAG D21637CE4652BDADC0A60A7FA6BA355FF5F9362F6F2BCF6D76EC191D1AAC774C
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
        boolean result;
        if (this.getBusinessUnit() == null) {
            String message = "DM Approvals List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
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
