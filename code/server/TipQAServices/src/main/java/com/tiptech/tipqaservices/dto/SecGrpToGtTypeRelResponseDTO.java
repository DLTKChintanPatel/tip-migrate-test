// LINT_TAG F86C49C7ED4BCB4D7ED71325EC3922C653F6E7E39B47647417D71F5A00D531AF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SecGrpToGtTypeRelResponseDTO extends BaseDTO{
    
    private List<AcGtAccess> securityGrpToGtTypeRelList;
    private List<AcGtAccess> securityGrpToGtTypeRelListAllGroups; 

    public List<AcGtAccess> getSecurityGrpToGtTypeRelListAllGroups() {
        return securityGrpToGtTypeRelListAllGroups;
    }

    public void setSecurityGrpToGtTypeRelListAllGroups(List<AcGtAccess> securityGrpToGtTypeRelListAllGroups) {
        this.securityGrpToGtTypeRelListAllGroups = securityGrpToGtTypeRelListAllGroups;
    }

    public List<AcGtAccess> getSecurityGrpToGtTypeRelList() {
        return securityGrpToGtTypeRelList;
    }

    public void setSecurityGrpToGtTypeRelList(List<AcGtAccess> securityGrpToGtTypeRelList) {
        this.securityGrpToGtTypeRelList = securityGrpToGtTypeRelList;
    }
    
}
