// LINT_TAG B2B4A923C35C3DCA428BDCFCCFE21A6C58FB34E0DF3C2C9787020779B5C40470
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class IpSetupUpdateRequestDTO extends BaseDTO{
    private boolean isUpdating;
    private boolean isCreating;
    private IpSetup ipSetup;
    private String businessUnit;

    public boolean isIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(boolean isUpdating) {
        this.isUpdating = isUpdating;
    }

    public boolean isIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean isCreating) {
        this.isCreating = isCreating;
    }

    public IpSetup getIpSetup() {
        return ipSetup;
    }

    public void setIpSetup(IpSetup ipSetup) {
        this.ipSetup = ipSetup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
