// LINT_TAG A985CD5B47ED6AE38C01B3D67F449B169404CEAB4B98307176D7BE6B4C3CD58D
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
public class LocationCodeUpdateRequestDTO extends BaseRequestDTO{
    private boolean isNew;
    private LocationCodeDTO locationRecord;

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public LocationCodeDTO getLocationRecord() {
        return locationRecord;
    }

    public void setLocationRecord(LocationCodeDTO locationRecord) {
        this.locationRecord = locationRecord;
    }
}
