package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class LocationWorkCenterRelListResponseDTO extends BaseDTO {
    private List<LocationWorkCenterRelDTO> locationWorkCenterRelList;
    private List<String> duplicateWorkCenterList;

    public List<LocationWorkCenterRelDTO> getLocationWorkCenterRelList() {
        return locationWorkCenterRelList;
    }

    public void setLocationWorkCenterRelList(List<LocationWorkCenterRelDTO> locationWorkCenterRelList) {
        this.locationWorkCenterRelList = locationWorkCenterRelList;
    }

    public List<String> getDuplicateWorkCenterList() {
        return duplicateWorkCenterList;
    }

    public void setDuplicateWorkCenterList(List<String> duplicateWorkCenterList) {
        this.duplicateWorkCenterList = duplicateWorkCenterList;
    }
}
