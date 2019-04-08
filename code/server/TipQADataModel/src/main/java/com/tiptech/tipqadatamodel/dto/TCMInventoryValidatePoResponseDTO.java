// LINT_TAG 4CBE74597276E5066FA655D90C743876815FFC3EE6257DF25CB6AC7D49E792D7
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
