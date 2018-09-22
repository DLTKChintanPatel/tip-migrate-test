// LINT_TAG 7F4B45EFF0ECBEC9580B17494B7C16EACFB268BE662A4637FAFCD1EDBF8A37F5
package com.tiptech.tipqadatamodel.dto;


public class AccessControlModuleRequestDTO {
    private String securityGroup;
    private String businessUnit;

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
}
