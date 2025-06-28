// LINT_TAG BA6CA1137FB5FDE5A5517B25EFB4CFEBFC0CA44688E7CC2ACD666C040486F3F1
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
