// LINT_TAG 49A787E59649F86BA770CF386626889CA2BBAE2092FA7C52E217BD114CBE6B84
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ValidateCustomerPartRelationResponseDTO extends BaseDTO {
    private Boolean isValid;

    public Boolean getIsValid() {
        return isValid;
    }

    public void setIsValid(Boolean isValid) {
        this.isValid = isValid;
    }
}
