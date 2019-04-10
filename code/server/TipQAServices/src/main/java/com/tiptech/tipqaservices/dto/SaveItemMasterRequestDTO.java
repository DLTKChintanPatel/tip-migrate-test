// LINT_TAG 5AE54C2AF3F5FA45BC8D23D33EA3452FDD2C9F97D482190560F28A8CD7B03A7C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class SaveItemMasterRequestDTO extends BaseDTO{
    private GItemMaster gItemMaster;
    private GItemMasterExt gItemMasterExt;
    private boolean isUpdating;
    private boolean isCreating;
    private boolean isActivate;
    

    public GItemMaster getgItemMaster() {
        return gItemMaster;
    }

    public void setgItemMaster(GItemMaster gItemMaster) {
        this.gItemMaster = gItemMaster;
    }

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

    public boolean isIsActivate() {
        return isActivate;
    }

    public void setIsActivate(boolean isActivate) {
        this.isActivate = isActivate;
    }

    public GItemMasterExt getgItemMasterExt() {
        return gItemMasterExt;
    }

    public void setgItemMasterExt(GItemMasterExt gItemMasterExt) {
        this.gItemMasterExt = gItemMasterExt;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getgItemMaster() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\n Item Master: " + getgItemMaster();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
        
}
