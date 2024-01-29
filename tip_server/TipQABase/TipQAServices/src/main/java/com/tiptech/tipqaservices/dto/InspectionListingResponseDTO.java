package com.tiptech.tipqaservices.dto;

import java.util.List;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class InspectionListingResponseDTO extends BaseDTO{
    private List<IPInspectionListDTO> ipList;
    private List<String> availableSerials; 
    private Boolean partIsOnHold;
    private Boolean userHasSkill;
    
    public List<IPInspectionListDTO> getIpList() {
        return ipList;
    }

    public void setIpList(List<IPInspectionListDTO> ipList) {
        this.ipList = ipList;
    }   
    
    public List<String> getAvailableSerials(){
        return availableSerials;
    }
    
    public void setAvailableSerials(List<String> availableSerials) {
        this.availableSerials = availableSerials;
    }

    public Boolean getPartIsOnHold() {
        return partIsOnHold;
    }

    public void setPartIsOnHold(Boolean partIsOnHold) {
        this.partIsOnHold = partIsOnHold;
    }

    public Boolean getUserHasSkill() {
        return userHasSkill;
    }

    public void setUserHasSkill(Boolean userHasSkill) {
        this.userHasSkill = userHasSkill;
    }
}
