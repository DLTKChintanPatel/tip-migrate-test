/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class MassReassignCommNcCaRequestDTO {
    private List<MassReassCommNcCaRequestObj> recordsToBeUpdated;
    private String moduleDescText;
    private String actionHistText;
    private String moduelType;
    private String tagType;
    private String businessUnit;

    public List<MassReassCommNcCaRequestObj> getRecordsToBeUpdated() {
        return recordsToBeUpdated;
    }

    public void setRecordsToBeUpdated(List<MassReassCommNcCaRequestObj> recordsToBeUpdated) {
        this.recordsToBeUpdated = recordsToBeUpdated;
    }

    public String getModuleDescText() {
        return moduleDescText;
    }

    public void setModuleDescText(String moduleDescText) {
        this.moduleDescText = moduleDescText;
    }

    public String getActionHistText() {
        return actionHistText;
    }

    public void setActionHistText(String actionHistText) {
        this.actionHistText = actionHistText;
    }

    public String getModuelType() {
        return moduelType;
    }

    public void setModuelType(String moduelType) {
        this.moduelType = moduelType;
    }

    public String getTagType() {
        return tagType;
    }

    public void setTagType(String tagType) {
        this.tagType = tagType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
    
}
