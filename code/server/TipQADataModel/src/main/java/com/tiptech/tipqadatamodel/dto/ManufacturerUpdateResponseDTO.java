// LINT_TAG B373AABA4F33846633BAAAFADC89720BA4C2CA15F795CC7526C64582877B3795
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
