// LINT_TAG A965584C97639DED8F55FCA48F6BB8FC6C24DF14574F7A1828BDC4F4254377D6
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
