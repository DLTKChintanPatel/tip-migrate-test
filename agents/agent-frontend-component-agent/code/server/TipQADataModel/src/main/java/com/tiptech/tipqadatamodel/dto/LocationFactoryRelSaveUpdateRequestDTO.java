package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLocationFactoryRel;

import java.util.List;

public class LocationFactoryRelSaveUpdateRequestDTO extends BaseRequestDTO {
    private String locateCode;
    private List<GLocationFactoryRel> locationFactoryRelList;

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public List<GLocationFactoryRel> getLocationFactoryRelList() {
        return locationFactoryRelList;
    }

    public void setLocationFactoryRelList(List<GLocationFactoryRel> locationFactoryRelList) {
        this.locationFactoryRelList = locationFactoryRelList;
    }
}
