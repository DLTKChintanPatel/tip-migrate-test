/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class FindPartNumberRequestDTO {
    
    private String businessUnit;
    private String partNumber;
    private String partGroup;
    private String commodityCode;
    private String routeCode;
    private String altMfgPart;
    private boolean isTypeAhead;    //Used when fire from auto complete textbox(Not find form)
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getAltMfgPart() {
        return altMfgPart;
    }

    public void setAltMfgPart(String altMfgPart) {
        this.altMfgPart = altMfgPart;
    }

    public boolean isIsTypeAhead() {
        return isTypeAhead;
    }

    public void setIsTypeAhead(boolean isTypeAhead) {
        this.isTypeAhead = isTypeAhead;
    }
}
