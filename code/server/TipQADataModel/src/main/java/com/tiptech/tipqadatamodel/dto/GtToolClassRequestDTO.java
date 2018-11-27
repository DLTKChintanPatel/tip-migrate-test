// LINT_TAG 53419B4970392CC98A56908FAA5A5DD654627746563C86F51AA332983A9D91A6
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
public class GtToolClassRequestDTO extends BaseDTO {

    private String toolClass;
    private String toolClassDesc;
    private String businessUnit;
    private String RStatus;
    private boolean isNew;

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    

    public String getToolClass() {
        return toolClass;
    }

    public void setToolClass(String toolClass) {
        this.toolClass = toolClass;
    }

    public String getToolClassDesc() {
        return toolClassDesc;
    }

    public void setToolClassDesc(String toolClassDesc) {
        this.toolClassDesc = toolClassDesc;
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

}
