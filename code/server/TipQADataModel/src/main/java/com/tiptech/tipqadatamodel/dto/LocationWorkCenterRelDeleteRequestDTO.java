package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLocationWorkCenterRel;

public class LocationWorkCenterRelDeleteRequestDTO extends BaseRequestDTO {
    private GLocationWorkCenterRel locationWorkCenterRel;

    public GLocationWorkCenterRel getLocationWorkCenterRel() {
        return locationWorkCenterRel;
    }

    public void setLocationWorkCenterRel(GLocationWorkCenterRel locationWorkCenterRel) {
        this.locationWorkCenterRel = locationWorkCenterRel;
    }
}
