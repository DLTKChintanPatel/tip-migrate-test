// LINT_TAG 4624A96A4317BEEB489AA5F311729D440663573338C756F5C1CDB940347BB99
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturer;

/**
 *
 * @author rs
 */
public class ManufacturerUpdateResponseDTO extends BaseDTO{
    private GManufacturer manufacturer;

    public GManufacturer getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(GManufacturer manufacturer) {
        this.manufacturer = manufacturer;
    }

}
