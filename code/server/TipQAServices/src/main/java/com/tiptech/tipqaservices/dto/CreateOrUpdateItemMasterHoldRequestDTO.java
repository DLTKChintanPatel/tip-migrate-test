// LINT_TAG BC7DECFD20364FDE21068AEBF839FD5D4AB9400A5158C9293F58CC62002A1EC1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ItemMasterDTO;

/**
 *
 * @author Dhaivat
 */
public class CreateOrUpdateItemMasterHoldRequestDTO extends BaseDTO{
    private ItemMasterDTO gItemMaster;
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

    public ItemMasterDTO getgItemMaster() {
        return gItemMaster;
    }

    public void setgItemMaster(ItemMasterDTO gItemMaster) {
        this.gItemMaster = gItemMaster;
    }

    public boolean isCreating() {
        return isCreating;
    }

    public void setCreating(boolean creating) {
        isCreating = creating;
    }

    public boolean isUpdating() {
        return isUpdating;
    }

    public void setUpdating(boolean updating) {
        isUpdating = updating;
    }
}
