package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLocationWorkCenterRel;

import java.util.List;

public class LocationWorkCenterRelSaveUpdateRequestDTO extends BaseRequestDTO {
    private String locateCode;
    private List<GLocationWorkCenterRel> locationWorkCenterRelList;

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public List<GLocationWorkCenterRel> getLocationWorkCenterRelList() {
        return locationWorkCenterRelList;
    }

    public void setLocationWorkCenterRelList(List<GLocationWorkCenterRel> locationWorkCenterRelList) {
        this.locationWorkCenterRelList = locationWorkCenterRelList;
    }
}