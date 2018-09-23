// LINT_TAG 2D9D79B5E29AD7AF2E905AB6B5A9DDDA86AC722F7BD75806D35F13B2357FD075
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
