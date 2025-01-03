// LINT_TAG AFECB880E8EE429E20E346557750617042CC6543ED48E6B84C771F38265BBE66
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ItemMasterDTO;

import java.util.Map;

/**
 *
 * @author Dhaivat
 */
public class SaveItemMasterRequestDTO extends BaseDTO{
    private ItemMasterDTO gItemMaster;
    private boolean isUpdating;
    private boolean isCreating;
    private boolean isActivate;
    private Map<String, String> loadOptions;
    

    public ItemMasterDTO getgItemMaster() {
        return gItemMaster;
    }

    public void setgItemMaster(ItemMasterDTO gItemMaster) {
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
