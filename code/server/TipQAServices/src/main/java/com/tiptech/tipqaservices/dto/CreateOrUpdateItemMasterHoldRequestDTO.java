// LINT_TAG 9A6174CAC276CFFE562F4FCDAB9D3FBE889C609B47E54DCCAA98179561148DF7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class CreateOrUpdateItemMasterHoldRequestDTO extends BaseDTO{
    private GItemMaster gItemMaster;
    private GItemMasterHold gItemMasterHold;
    private String operationType;
    private boolean isCreating;
    private boolean isUpdating;

    public GItemMasterHold getgItemMasterHold() {
        return gItemMasterHold;
    }

    public void setgItemMasterHold(GItemMasterHold gItemMasterHold) {
        this.gItemMasterHold = gItemMasterHold;
    }

    public boolean isIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean isCreating) {
        this.isCreating = isCreating;
    }

    public boolean isIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(boolean isUpdating) {
        this.isUpdating = isUpdating;
    }

    public String getOperationType() {
        return operationType;
    }

    public void setOperationType(String operationType) {
        this.operationType = operationType;
    }

    public GItemMaster getgItemMaster() {
        return gItemMaster;
    }

    public void setgItemMaster(GItemMaster gItemMaster) {
        this.gItemMaster = gItemMaster;
    }
    
    
    
    
}
