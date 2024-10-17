// LINT_TAG D89E15E94A697CCF72BFBDF5BB46DEAD5CC7548A37B54699A43735D7D62968B3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ItemMasterDTO;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveItemMasterMassUpdateRequestDTO {
    private List<ItemMasterDTO> itemMasterList;
    private String clearPartFamily;
    private String serialPattern;
    private String partFamily;
    private String clearRouteCode;
    private Long routeNumber;
    private String routeCode;
    private String clearPartGroup;
    private String partGroup;
    private String clearCountryCode;
    private String countryCode;
    private String cotsItem;

    public List<ItemMasterDTO> getItemMasterList() {
        return itemMasterList;
    }

    public void setItemMasterList(List<ItemMasterDTO> itemMasterList) {
        this.itemMasterList = itemMasterList;
    }

    public String getClearPartFamily() {
        return clearPartFamily;
    }

    public void setClearPartFamily(String clearPartFamily) {
        this.clearPartFamily = clearPartFamily;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public String getClearRouteCode() {
        return clearRouteCode;
    }

    public void setClearRouteCode(String clearRouteCode) {
        this.clearRouteCode = clearRouteCode;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getClearPartGroup() {
        return clearPartGroup;
    }

    public void setClearPartGroup(String clearPartGroup) {
        this.clearPartGroup = clearPartGroup;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getClearCountryCode() {
        return clearCountryCode;
    }

    public void setClearCountryCode(String clearCountryCode) {
        this.clearCountryCode = clearCountryCode;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public String getCotsItem() {
        return cotsItem;
    }

    public void setCotsItem(String cotsItem) {
        this.cotsItem = cotsItem;
    }

    public String getSerialPattern() {
        return serialPattern;
    }

    public void setSerialPattern(String serialPattern) {
        this.serialPattern = serialPattern;
    }

    public Long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(Long routeNumber) {
        this.routeNumber = routeNumber;
    }
    
    
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getItemMasterList() == null || this.getItemMasterList().isEmpty()) {
            String message = "Request expects a value for the following : \nReceived the values :\n Item Master List: " + getItemMasterList();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
    
}
