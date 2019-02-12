// LINT_TAG 7D17D3A86150FEC7DF41C0009E95288802F1EA3CD6162FC3F72422E7C32D93FD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class ValidatePartRequestDTO {
    
    private String partNumber;
    private String businessUnit;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public String toString() {
        return "ValidatePartRequestDTO{" + "partNumber=" + partNumber + ", businessUnit=" + businessUnit + '}';
    }
    
}
