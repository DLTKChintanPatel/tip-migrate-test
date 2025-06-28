// LINT_TAG C1A4DC5822C310D15046E0CA5CDAD4555A6D5EC1478F2C26A6FC95D1F5BD9381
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
public class ManufacturerUpdateRequestDTO extends BaseRequestDTO{
    private GManufacturer manufacturer;
    private boolean isNew;

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
    public GManufacturer getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(GManufacturer manufacturer) {
        this.manufacturer = manufacturer;
    }
}
