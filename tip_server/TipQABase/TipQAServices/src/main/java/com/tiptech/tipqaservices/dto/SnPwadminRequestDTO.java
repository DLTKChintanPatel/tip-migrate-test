/*
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Paul
 */
public class SnPwadminRequestDTO {
    
    private String businessUnit;
    private List<String> securityGroups;

    public SnPwadminRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<String> getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List<String> securityGroups) {
        this.securityGroups = securityGroups;
    }

}
