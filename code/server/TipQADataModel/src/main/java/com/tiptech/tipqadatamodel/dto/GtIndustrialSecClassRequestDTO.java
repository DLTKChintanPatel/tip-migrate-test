// LINT_TAG 6DFC12E9159D2937ED0B03F2FD9E6C9E8B4294A08D9D06C98EB5C7F256FC7C95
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
public class GtIndustrialSecClassRequestDTO extends BaseRequestDTO{
    
    private String industrialSecClass;
     private String industrialSecClassDesc;
     private String businessUnit;
     private String status;
     private boolean isNew;

    public String getIndustrialSecClass() {
        return industrialSecClass;
    }

    public void setIndustrialSecClass(String industrialSecClass) {
        this.industrialSecClass = industrialSecClass;
    }

    public String getIndustrialSecClassDesc() {
        return industrialSecClassDesc;
    }

    public void setIndustrialSecClassDesc(String industrialSecClassDesc) {
        this.industrialSecClassDesc = industrialSecClassDesc;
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
