// LINT_TAG 65966A964DA0A518521D39238DB10B61B1E0C176E9C505A73942E89BCBFFE3E5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author mob
 */
public class LocationCodeResponseListDTO extends BaseDTO {
    
    private List<LocationCodeResponseDTO> locationCodes;
    private List<GLocationCodes> locationCodesList;
    private List<String> locationCodesStringList;
    
    public List<LocationCodeResponseDTO> getLocationCodes() {
        return locationCodes;
    }

    public void setLocationCodes(List<LocationCodeResponseDTO> locationCodes) {
        this.locationCodes = locationCodes;
    }

    public List<GLocationCodes> getLocationCodesList() {
        return locationCodesList;
    }

    public void setLocationCodesList(List<GLocationCodes> locationCodesList) {
        this.locationCodesList = locationCodesList;
    }

    public List<String> getLocationCodesStringList() {
        return locationCodesStringList;
    }

    public void setLocationCodesStringList(List<String> locationCodesStringList) {
        this.locationCodesStringList = locationCodesStringList;
    }

    @Override
    public String toString() {
        return "LocationCodeResponseListDTO{" + "locationCodes=" + locationCodes + ", locationCodesList=" + locationCodesList + ", locationCodesStringList=" + locationCodesStringList + '}';
    }
    
    
    
}