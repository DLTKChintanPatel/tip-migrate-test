/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.dto.FindFormLocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseListDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */

@Service(value = "LocationService")
@Scope("singleton")
public class LocationService {

    @Autowired
    private LocationDAO locationDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;

    // This method will return the list of Location Codes for the drop-down in Asset Management screens.
    public LocationCodeResponseListDTO getLocationCodes(LocationCodeRequestDTO req) {
        LocationCodeResponseListDTO response = new LocationCodeResponseListDTO();
        LocationCodeResponseDTO locationDTO;
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GLocationCodes> locations = locationDAO.getLocationCodes(businessUnits);
        
        List<LocationCodeResponseDTO> locationList = new ArrayList(locations.size());
        for (GLocationCodes location : locations) {
            locationDTO = new LocationCodeResponseDTO();
            PropertyHelper.copyProperties(location, locationDTO);
            locationList.add(locationDTO);
        }
        response.setLocationCodes(locationList);
        return response;
    }
    
    public LocationCodeResponseListDTO getLocationCodesBasedOnModule(LocationCodeRequestDTO req) {
        LocationCodeResponseListDTO response = new LocationCodeResponseListDTO();
        String module = null;
        
        if(!isNullorEmpty(req.getAppliesToAm()) && req.getAppliesToAm().equals("T")){
            module = "AM";
        }
        else if(!isNullorEmpty(req.getAppliesToCa()) && req.getAppliesToCa().equals("T")){
            module = "CA";
        }
        
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GLocationCodes> locations = locationDAO.getLocationCodesBasedOnModule(businessUnits, module);
        List<String> locationListOfStrings = getListOfLocdationCodesInString(locations);
        locationListOfStrings.add("");
        response.setLocationCodesStringList(locationListOfStrings);
        return response;
    }
    
    private List<String> getListOfLocdationCodesInString(List<GLocationCodes> locations){
        List<String> locationCodesList = new ArrayList<>();
        if(locations != null && !locations.isEmpty()){
            for(GLocationCodes location: locations){
                locationCodesList.add(location.getLocateCode());
            }
        }
        return locationCodesList;
    }
    
    public LocationCodeResponseListDTO getLocationCodesPerModule(FindFormLocationCodeRequestDTO req) {
        LocationCodeResponseListDTO response = new LocationCodeResponseListDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GLocationCodes> locations = locationDAO.getLocationCodesPerModule(businessUnits, req);
        response.setLocationCodesList(locations);
        return response;
    }
 
}
