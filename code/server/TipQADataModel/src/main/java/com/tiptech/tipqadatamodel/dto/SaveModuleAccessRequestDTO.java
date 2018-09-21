// LINT_TAG D8BD27065BFFDF520C46D63F49EB4DAA0E53C67697BF4CA52557E0EDCD7177BB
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
