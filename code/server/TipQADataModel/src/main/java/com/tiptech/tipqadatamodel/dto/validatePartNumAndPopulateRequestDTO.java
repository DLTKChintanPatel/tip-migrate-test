// LINT_TAG BD36E344B13E320F913FC0A78F77F60A350FE3B2F2FD5A24007896FEBA200E60
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class validatePartNumAndPopulateRequestDTO {
   
   private String businessUnit;
   private String partNumber;
   private String workOrder;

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

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    @Override
    public String toString() {
        return "validatePartNumAndPopulateRequestDTO{" + "businessUnit=" + businessUnit + ", partNumber=" + partNumber + ", workOrder=" + workOrder + '}';
    }
    
   
}
