// LINT_TAG 96B28ACEE87604EC437592C25D6C19005470FE5E00A157056BCA3C1431AF53B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CustomElementDeleteReactivateResponseDTO extends BaseDTO{
    
    private boolean success;

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }
    
}
