// LINT_TAG 1C05BB857FDC56FFFB8329DA5C29145EC365F1FD1F6FEBF267C65A701AEE3C5B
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
