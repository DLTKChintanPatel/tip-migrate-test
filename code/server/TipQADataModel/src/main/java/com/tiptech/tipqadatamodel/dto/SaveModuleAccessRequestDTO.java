// LINT_TAG 5B66521E40E28F687AA7E91068118C4B0E9569FD62D442172BC52CF2E2D65FAD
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
