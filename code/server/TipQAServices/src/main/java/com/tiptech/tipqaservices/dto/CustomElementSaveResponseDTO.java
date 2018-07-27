// LINT_TAG 9C5ECC7CFCE89D7428CF1F38EAC1CCC41E226F992F48609A474B7FC17D32286
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class CustomElementSaveResponseDTO extends BaseDTO{
    
    private boolean success;

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }
    
}
