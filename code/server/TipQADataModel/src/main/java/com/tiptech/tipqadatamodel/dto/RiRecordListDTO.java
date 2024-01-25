// LINT_TAG 394F1ADF8C69E4FFD6005D7CF1C21D24EB0E5ACD25A9DA7E6B54D8A8F2FE4752
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import java.util.List;


public class RiRecordListDTO extends RiRecord{

    private String customerNcnumber;
    private String partDescription;
    private String assignedToName;
    private String inspByName;
    private String supplierName;
    private String customerName;
    private String partOnHold;
    private List<CustomDataDTO> additionalFields;

    public String getCustomerNcnumber() {
        return customerNcnumber;
    }

    public void setCustomerNcnumber(String customerNcnumber) {
        this.customerNcnumber = customerNcnumber;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public String getAssignedToName() {
        return assignedToName;
    }

    public void setAssignedToName(String assignedToName) {
        this.assignedToName = assignedToName;
    }

    public String getInspByName() {
        return inspByName;
    }

    public void setInspByName(String inspByName) {
        this.inspByName = inspByName;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getPartOnHold() {
        return partOnHold;
    }

    public void setPartOnHold(String partOnHold) {
        this.partOnHold = partOnHold;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

}
