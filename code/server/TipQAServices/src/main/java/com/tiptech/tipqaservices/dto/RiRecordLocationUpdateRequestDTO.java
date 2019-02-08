// LINT_TAG 9DF7B4D14A95D52181369449B1886CC2E90C6EC76BA139D278E43981E9A44FCF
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
