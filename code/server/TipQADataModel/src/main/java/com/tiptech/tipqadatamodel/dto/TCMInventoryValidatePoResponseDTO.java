// LINT_TAG F1E1F83992131B5EE5234EDA6C0E8FC36CA00DCE4753CD5B5DE193EAFEC1C225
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
