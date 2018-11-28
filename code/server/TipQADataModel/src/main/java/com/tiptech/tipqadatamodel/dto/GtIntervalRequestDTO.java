// LINT_TAG 3E5F1FC6ED263D44CE99C3FD958FDBA9965A7D925F4AE338DC55023283D3A193
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author SriHarsha
 */
public class GtIntervalRequestDTO extends BaseRequestDTO {
    
     private String intervalType;
     private String intervalDesc;
     private String alwInterQtyCheckInUpdate;
     private String alwInterQtyPmUpdate;
     private String businessUnit;
     private String status;
     private boolean isNew;

    public String getIntervalType() {
        return intervalType;
    }

    public void setIntervalType(String intervalType) {
        this.intervalType = intervalType;
    }

    public String getIntervalDesc() {
        return intervalDesc;
    }

    public void setIntervalDesc(String intervalDesc) {
        this.intervalDesc = intervalDesc;
    }

    public String getAlwInterQtyCheckInUpdate() {
        return alwInterQtyCheckInUpdate;
    }

    public void setAlwInterQtyCheckInUpdate(String alwInterQtyCheckInUpdate) {
        this.alwInterQtyCheckInUpdate = alwInterQtyCheckInUpdate;
    }

    public String getAlwInterQtyPmUpdate() {
        return alwInterQtyPmUpdate;
    }

    public void setAlwInterQtyPmUpdate(String alwInterQtyPmUpdate) {
        this.alwInterQtyPmUpdate = alwInterQtyPmUpdate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    
    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
     
     
}
