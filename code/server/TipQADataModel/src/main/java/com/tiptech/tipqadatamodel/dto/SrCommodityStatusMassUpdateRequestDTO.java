/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author jmc
 */
public class SrCommodityStatusMassUpdateRequestDTO {
    
    private List<SrCommodityStatusSaveRequestDTO> commodityRecords;
    private String businessUnit;
    private String supplierNumber;
    private String siteCode;

    public SrCommodityStatusMassUpdateRequestDTO() {
    }

    public List<SrCommodityStatusSaveRequestDTO> getCommodityRecords() {
        return commodityRecords;
    }

    public void setCommodityRecords(List<SrCommodityStatusSaveRequestDTO> commodityRecords) {
        this.commodityRecords = commodityRecords;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getCommodityRecords() == null) {
            String message = "SR Commodity Status Mass Update request expects a value for the following : \nReceived the values :\nCommodity Records : " + getCommodityRecords();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
