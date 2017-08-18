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
public class ValidatePartNumberResponseDTO extends BaseDTO{
    private Boolean isValidPartNumber;

    public Boolean getIsValidPartNumber() {
        return isValidPartNumber;
    }

    public void setIsValidPartNumber(Boolean isValidPartNumber) {
        this.isValidPartNumber = isValidPartNumber;
    }
    
    
}
