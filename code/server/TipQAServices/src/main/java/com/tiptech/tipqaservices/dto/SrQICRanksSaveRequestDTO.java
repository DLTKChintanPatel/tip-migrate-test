/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SrQICRanksSaveRequestDTO {
    private List<SrQicRanks> srQicRanksList;
    private String businessUnit;
    private String supplierNumber;
    private String siteCode;
    private String srCategory;

    public List<SrQicRanks> getSrQicRanksList() {
        return srQicRanksList;
    }

    public void setSrQicRanksList(List<SrQicRanks> srQicRanksList) {
        this.srQicRanksList = srQicRanksList;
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

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }
    
    
    
}
