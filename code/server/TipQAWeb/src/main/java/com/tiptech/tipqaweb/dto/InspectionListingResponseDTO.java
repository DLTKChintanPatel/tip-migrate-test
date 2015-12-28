package com.tiptech.tipqaweb.dto;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;


public class InspectionListingResponseDTO extends BaseDTO{
    private List<IPInspectionListDTO> IpList;
    private List<String> availableSerials; 

    public List<IPInspectionListDTO> getIpList() {
        return IpList;
    }

    public void setIpList(List<IPInspectionListDTO> IpList) {
        this.IpList = IpList;
    }   
    
    public List<String> getAvailableSerials(){
        return availableSerials;
    }
    
    public void setAvailableSerials(List<String> availableSerials) {
        this.availableSerials = availableSerials;
    }
}
