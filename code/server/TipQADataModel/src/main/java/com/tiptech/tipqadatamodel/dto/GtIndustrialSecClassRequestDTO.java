// LINT_TAG AD8C664CA98B4C8D73FE28491135762BE4109CFC5C894DA54C5A1EC5F4F58F59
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
     private String RStatus;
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
