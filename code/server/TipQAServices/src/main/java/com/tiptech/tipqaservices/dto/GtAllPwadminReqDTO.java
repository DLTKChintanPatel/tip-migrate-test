package com.tiptech.tipqaservices.dto;

import java.util.List;

public class GtAllPwadminReqDTO {
    private String businessUnit;
    private List<String> securityGroupList;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<String> getSecurityGroupList() {
        return securityGroupList;
    }

    public void setSecurityGroupList(List<String> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }
}
