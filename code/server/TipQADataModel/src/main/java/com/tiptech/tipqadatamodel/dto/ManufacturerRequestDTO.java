// LINT_TAG 7B9E82EBE0BD742BCE35D0228299049F284BF1AE82088809D7633F219C500420
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author tab
 */
public class ManufacturerRequestDTO extends BaseRequestDTO{
    private String manufacturer;

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }
}
