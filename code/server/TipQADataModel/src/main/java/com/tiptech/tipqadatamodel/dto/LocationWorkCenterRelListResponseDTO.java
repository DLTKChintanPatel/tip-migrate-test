package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class LocationWorkCenterRelListResponseDTO extends BaseDTO {
    private List<LocationWorkCenterRelDTO> locationWorkCenterRelList;

    public List<LocationWorkCenterRelDTO> getLocationWorkCenterRelList() {
        return locationWorkCenterRelList;
    }

    public void setLocationWorkCenterRelList(List<LocationWorkCenterRelDTO> locationWorkCenterRelList) {
        this.locationWorkCenterRelList = locationWorkCenterRelList;
    }
}
