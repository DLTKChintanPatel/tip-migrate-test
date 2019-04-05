// LINT_TAG C387A400C7F8C963FBA294EA84B9B04F5896C902947BC21604731235788619A8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class gtToolCriteriaSaveDTO extends gtToolCriteriaDTO {
    private boolean isNewCriteriaRow;
    private boolean isNewMeasurement;
    private boolean isResultTextRevised;
    private boolean isBlankInstRevised;
    private boolean isSuppressedCriteriaClearing;
    //fields for validation 
    private boolean hasBeenOverridden;
    private String overrideComments;
    private Long overrideAttachmentGrp; 
    private String whoApprovedOverride;

    public boolean isIsNewCriteriaRow() {
        return isNewCriteriaRow;
    }

    public void setIsNewCriteriaRow(boolean isNewCriteriaRow) {
        this.isNewCriteriaRow = isNewCriteriaRow;
    }

    public boolean isIsNewMeasurement() {
        return isNewMeasurement;
    }

    public void setIsNewMeasurement(boolean isNewMeasurement) {
        this.isNewMeasurement = isNewMeasurement;
    }

    public boolean isIsResultTextRevised() {
        return isResultTextRevised;
    }

    public void setIsResultTextRevised(boolean isResultTextRevised) {
        this.isResultTextRevised = isResultTextRevised;
    }

    public boolean isIsBlankInstRevised() {
        return isBlankInstRevised;
    }

    public void setIsBlankInstRevised(boolean isBlankInstRevised) {
        this.isBlankInstRevised = isBlankInstRevised;
    }

    public boolean isIsSuppressedCriteriaClearing() {
        return isSuppressedCriteriaClearing;
    }

    public void setIsSuppressedCriteriaClearing(boolean isSuppressedCriteriaClearing) {
        this.isSuppressedCriteriaClearing = isSuppressedCriteriaClearing;
    }

    public boolean isHasBeenOverridden() {
        return hasBeenOverridden;
    }

    public void setHasBeenOverridden(boolean hasBeenOverridden) {
        this.hasBeenOverridden = hasBeenOverridden;
    }

    public String getOverrideComments() {
        return overrideComments;
    }

    public void setOverrideComments(String overrideComments) {
        this.overrideComments = overrideComments;
    }

    public Long getOverrideAttachmentGrp() {
        return overrideAttachmentGrp;
    }

    public void setOverrideAttachmentGrp(Long overrideAttachmentGrp) {
        this.overrideAttachmentGrp = overrideAttachmentGrp;
    }

    public String getWhoApprovedOverride() {
        return whoApprovedOverride;
    }

    public void setWhoApprovedOverride(String whoApprovedOverride) {
        this.whoApprovedOverride = whoApprovedOverride;
    }
    
}
