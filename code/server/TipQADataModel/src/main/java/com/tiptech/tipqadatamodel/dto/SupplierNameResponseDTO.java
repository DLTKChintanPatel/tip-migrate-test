/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author mob
 */
public class SupplierNameResponseDTO extends BaseDTO {
    
    private String SupplierName;
    private String businessUnit;
    private List<String> siteCodeList;

    public String getSupplierName() {
        return SupplierName;
    }

    public void setSupplierName(String SupplierName) {
        this.SupplierName = SupplierName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<String> getSiteCodeList() {
        return siteCodeList;
    }

    public void setSiteCodeList(List<String> siteCodeList) {
        this.siteCodeList = siteCodeList;
    }

    @Override
    public String toString() {
        return "SupplierNameResponseDTO{" + "SupplierName=" + SupplierName + ", businessUnit=" + businessUnit + ", siteCodeList=" + siteCodeList + '}';
    }
    
    
    
}
