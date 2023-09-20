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
    private String moduleType;
    private String tagType;
    private String businessUnit;
    private boolean massProcessing;
    private boolean massReversing;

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

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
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

    public boolean isMassProcessing() {
        return massProcessing;
    }

    public void setMassProcessing(boolean massProcessing) {
        this.massProcessing = massProcessing;
    }

    public boolean isMassReversing() {
        return massReversing;
    }

    public void setMassReversing(boolean massReversing) {
        this.massReversing = massReversing;
    }
}
