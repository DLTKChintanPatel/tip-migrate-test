// LINT_TAG BF77AF6E26AAA9D2491FB8B1C378452C306A8784E4354D8834092938AC9576EE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Map;
import java.util.Set;

/**
 *
 * @author Dhaivat
 */
public class FindPartNumberRequestDTO extends  PaginationRequestDTO{

    private String businessUnit;
    private String partNumber;
    private String partGroup;
    private String partDesc;
    private String commodityCode;
    private String routeCode;
    private String altMfgPart;
    private boolean isTypeAhead;    //Used when fire from auto complete textbox(Not find form)
    private String itemMake;
    private String itemBuy;
    private String inspRequired;
    private String riPlanningRequired;
    private String itemType;
    private String partFamily;
    private String serialNumberUniqueness;
    private String traceBySerialNumber;
    private String intervalControlledItem;
    private String availableForMtbf;
    Map<String, Set<String>> supplierSiteCodeMap;
    private String customerNumber; // Added for customer-based part number filtering

    public FindPartNumberRequestDTO() {}

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getIntervalControlledItem() {
        return intervalControlledItem;
    }

    public void setIntervalControlledItem(String intervalControlledItem) {
        this.intervalControlledItem = intervalControlledItem;
    }

    public String getAvailableForMtbf() {
        return availableForMtbf;
    }

    public void setAvailableForMtbf(String availableForMtbf) {
        this.availableForMtbf = availableForMtbf;
    }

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

    public String getItemMake() {
        return itemMake;
    }

    public void setItemMake(String itemMake) {
        this.itemMake = itemMake;
    }

    public String getItemBuy() {
        return itemBuy;
    }

    public void setItemBuy(String itemBuy) {
        this.itemBuy = itemBuy;
    }

    public String getInspRequired() {
        return inspRequired;
    }

    public void setInspRequired(String inspRequired) {
        this.inspRequired = inspRequired;
    }

    public String getRiPlanningRequired() {
        return riPlanningRequired;
    }

    public void setRiPlanningRequired(String riPlanningRequired) {
        this.riPlanningRequired = riPlanningRequired;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getPartFamily () {
        return partFamily;
    }

    public void setPartFamily ( String partFamily ) {
        this.partFamily = partFamily;
    }

    public String getSerialNumberUniqueness () {
        return serialNumberUniqueness;
    }

    public void setSerialNumberUniqueness ( String serialNumberUniqueness ) {
        this.serialNumberUniqueness = serialNumberUniqueness;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Find Part Number request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "FindPartNumberRequestDTO{" + "businessUnit=" + businessUnit + ", partNumber=" + partNumber + ", partGroup=" + partGroup + ", partDesc=" + partDesc + ", commodityCode=" + commodityCode + ", routeCode=" + routeCode + ", altMfgPart=" + altMfgPart + ", isTypeAhead=" + isTypeAhead + ", itemMake=" + itemMake + ", itemBuy=" + itemBuy + ", inspRequired=" + inspRequired + ", riPlanningRequired=" + riPlanningRequired + ", itemType=" + itemType + ", partFamily=" + partFamily + ", serialNumberUniqueness=" + serialNumberUniqueness + '}';
    }

}
