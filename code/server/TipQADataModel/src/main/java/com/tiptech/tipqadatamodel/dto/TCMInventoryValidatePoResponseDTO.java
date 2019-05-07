// LINT_TAG 764712D7E17D27BAD2129863559B7128EA047F1D093FA9F3E2094E2660E8CF58
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rafiul
 */
public class TCMInventoryValidatePoResponseDTO extends BaseDTO{
    boolean validData;

    public TCMInventoryValidatePoResponseDTO() {
    }

    public TCMInventoryValidatePoResponseDTO(boolean validData) {
        this.validData = validData;
    }

    public boolean isValidData() {
        return validData;
    }

    public void setValidData(boolean validData) {
        this.validData = validData;
    }
}
