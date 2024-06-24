// LINT_TAG 7520AC178150148B97F3930425F2146116C1797848525D84DEAB166C3D358E55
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
    
    private String supplierName;
    private String businessUnit;
    private List<String> siteCodeList;

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String SupplierName) {
        this.supplierName = SupplierName;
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
        return "SupplierNameResponseDTO{" + "SupplierName=" + supplierName + ", businessUnit=" + businessUnit + ", siteCodeList=" + siteCodeList + '}';
    }
    
    
    
}
