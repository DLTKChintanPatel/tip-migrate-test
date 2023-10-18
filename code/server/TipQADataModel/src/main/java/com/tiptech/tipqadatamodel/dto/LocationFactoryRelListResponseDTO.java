package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class LocationFactoryRelListResponseDTO extends BaseDTO {
    private List<LocationFactoryRelDTO> locationFactoryRelList;

    public List<LocationFactoryRelDTO> getLocationFactoryRelList() {
        return locationFactoryRelList;
    }

    public void setLocationFactoryRelList(List<LocationFactoryRelDTO> locationFactoryRelList) {
        this.locationFactoryRelList = locationFactoryRelList;
    }
}