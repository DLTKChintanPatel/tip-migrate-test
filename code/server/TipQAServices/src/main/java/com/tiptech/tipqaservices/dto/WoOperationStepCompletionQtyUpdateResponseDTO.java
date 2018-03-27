/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class WoOperationStepCompletionQtyUpdateResponseDTO extends BaseDTO{
    private boolean isWorkOrderComplete;

    public WoOperationStepCompletionQtyUpdateResponseDTO() {
    }
    
    

    public boolean isIsWorkOrderComplete() {
        return isWorkOrderComplete;
    }

    public void setIsWorkOrderComplete(boolean isWorkOrderComplete) {
        this.isWorkOrderComplete = isWorkOrderComplete;
    }

    
}
