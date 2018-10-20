// LINT_TAG 290EB667BDD9B1B6E45201F44503C15F7CE9F88590BEF3507BB28EA961D040B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class LocationCodeListResponseDTO extends BaseDTO{
    private List<LocationCodeDTO> locationCodeList;

    public List<LocationCodeDTO> getLocationCodeList() {
        return locationCodeList;
    }

    public void setLocationCodeList(List<LocationCodeDTO> locationCodeList) {
        this.locationCodeList = locationCodeList;
    }
}
