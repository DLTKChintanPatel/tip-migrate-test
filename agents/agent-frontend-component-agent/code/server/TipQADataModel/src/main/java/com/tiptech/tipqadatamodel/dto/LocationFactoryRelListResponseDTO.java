package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class LocationFactoryRelListResponseDTO extends BaseDTO {
    private List<LocationFactoryRelDTO> locationFactoryRelList;
    private List<String> duplicateFactoryList;
    private List<String> factoryListNotSharingModule;

    public List<LocationFactoryRelDTO> getLocationFactoryRelList() {
        return locationFactoryRelList;
    }

    public void setLocationFactoryRelList(List<LocationFactoryRelDTO> locationFactoryRelList) {
        this.locationFactoryRelList = locationFactoryRelList;
    }

    public List<String> getDuplicateFactoryList() {
        return duplicateFactoryList;
    }

    public void setDuplicateFactoryList(List<String> duplicateFactoryList) {
        this.duplicateFactoryList = duplicateFactoryList;
    }

    public List<String> getFactoryListNotSharingModule() {
        return factoryListNotSharingModule;
    }

    public void setFactoryListNotSharingModule(List<String> factoryListNotSharingModule) {
        this.factoryListNotSharingModule = factoryListNotSharingModule;
    }
}