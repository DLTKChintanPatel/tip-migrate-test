// LINT_TAG 193C1C209BA813FB871BE3C8DCF41261A433FCBE3A8A0BCDEB0C6017A43C646D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class LocationCodeUpdateResponseDTO extends BaseDTO{
    private LocationCodeDTO locationCode;

    public LocationCodeDTO getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(LocationCodeDTO locationCode) {
        this.locationCode = locationCode;
    }
}
