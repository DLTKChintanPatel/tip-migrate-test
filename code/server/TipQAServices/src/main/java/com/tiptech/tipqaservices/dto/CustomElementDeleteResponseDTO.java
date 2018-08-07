// LINT_TAG 2C599F834BD6EEA350925D37B22E29B7341595D3BF261DAC71291BAA4E5CCF92
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CustomElementDeleteResponseDTO extends BaseDTO{
    
    private boolean success;

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }
    
}
