/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author rs
 */
public class SupplierListRequestDTO {
    
    String businessUnit;
    String queryRequirements;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getQueryRequirements() {
        return queryRequirements;
    }

    public void setQueryRequirements(String queryRequirements) {
        this.queryRequirements = queryRequirements;
    }
    
}
