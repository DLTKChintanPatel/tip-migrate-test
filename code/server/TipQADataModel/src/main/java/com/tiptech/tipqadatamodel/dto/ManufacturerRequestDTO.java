// LINT_TAG 45573675788EF37E8237F7D4D7EFB3B6C856289EBEDC0B867A2AAA711986171A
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
