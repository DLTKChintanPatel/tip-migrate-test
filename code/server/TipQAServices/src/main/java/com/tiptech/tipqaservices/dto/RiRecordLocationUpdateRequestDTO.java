// LINT_TAG 1E8E83EFD6B6E65631BC61014346603DEE8F5310E4AD4F2C4FCF1F8AE8F12B85
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class RiRecordLocationUpdateRequestDTO extends BaseRequestDTO {
    private long risn;
    private String location;
    private String warehouse;

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    @Override
    public String toString() {
        return "RiRecordLocationUpdateRequestDTO{" + "risn=" + risn + ", location=" + location + ", warehouse=" + warehouse + '}';
    }
    
}
