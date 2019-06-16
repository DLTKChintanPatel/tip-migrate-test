// LINT_TAG 884CE91CF710D1072AD63EA063E4D37A6A95E9A871938E56F4CCEA84CB12115A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mwi
 */
public class QIFStatisticalDataDTO {
    
    private String inspectionStart;
    private String customerNumber;

    public String getInspectionStart() {
        return inspectionStart;
    }

    public void setInspectionStart(String inspectionStart) {
        this.inspectionStart = inspectionStart;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }  
}
