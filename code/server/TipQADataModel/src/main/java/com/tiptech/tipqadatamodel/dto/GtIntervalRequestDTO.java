// LINT_TAG C6FE7C28C173E1AAC415D3CDFC8539E66366497E38BFB2BF90EB64C098548984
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
     private String RStatus;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
     
     
}
