// LINT_TAG 82C91D60F7734931C432A4E8E511B67142B8DE5F1E89434F630203BEB5027271
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturer;
import java.util.List;

/**
 *
 * @author rs
 */
public class ManufacturerListResponseDTO extends BaseDTO{
    private List<GManufacturer> manufacturer;

    public List<GManufacturer> getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(List<GManufacturer> manufacturer) {
        this.manufacturer = manufacturer;
    }
}
