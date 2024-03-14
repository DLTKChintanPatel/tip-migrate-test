package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLocationFactoryRel;

public class LocationFactoryRelDeleteRequestDTO extends BaseRequestDTO {
    private GLocationFactoryRel locationFactoryRel;

    public GLocationFactoryRel getLocationFactoryRel() {
        return locationFactoryRel;
    }

    public void setLocationFactoryRel(GLocationFactoryRel locationFactoryRel) {
        this.locationFactoryRel = locationFactoryRel;
    }
}
