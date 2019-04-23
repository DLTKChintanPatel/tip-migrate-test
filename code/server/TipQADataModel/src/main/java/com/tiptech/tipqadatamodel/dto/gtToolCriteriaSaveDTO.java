// LINT_TAG 69B983297AC937E238907B6E276B0C5C149079AEE66004AEC6344155C69E1D0E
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
    private boolean isInstTextRevised;
    private boolean isEdited;
    
    //fields for validation 
    private boolean hasBeenOverridden;
    private String overrideComments;
    private Long overrideAttachmentGrp; 
    private String whoApprovedOverride;

    public boolean isIsInstTextRevised() {
        return isInstTextRevised;
    }

    public void setIsInstTextRevised(boolean isInstTextRevised) {
        this.isInstTextRevised = isInstTextRevised;
    }

    public boolean isIsEdited() {
        return isEdited;
    }

    public void setIsEdited(boolean isEdited) {
        this.isEdited = isEdited;
    }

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
