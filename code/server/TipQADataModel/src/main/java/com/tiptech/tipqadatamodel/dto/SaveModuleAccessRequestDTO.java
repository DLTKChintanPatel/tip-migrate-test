// LINT_TAG E191E71590D15FFF101F7308EFB5593D6DA4DDDC2A647400FB635AEE32D7D3E1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcModuleAccess;
import java.util.List;

public class SaveModuleAccessRequestDTO extends BaseRequestDTO{

    private String securityGroup;
    private String businessUnit;
    private String moduleType;
    private List<AcModuleAccess> acModuleAccessList;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public List<AcModuleAccess> getAcModuleAccessList() {
        return acModuleAccessList;
    }

    public void setAcModuleAccessList(List<AcModuleAccess> acModuleAccessList) {
        this.acModuleAccessList = acModuleAccessList;
    }

}
