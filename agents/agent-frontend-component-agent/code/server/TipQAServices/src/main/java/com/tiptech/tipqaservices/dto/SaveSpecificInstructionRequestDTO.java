// LINT_TAG 54599C44EBBACF1CF4F57C7EEE1ACD31B0B3A5A51AE4C086C4E76DC7138C6755
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;

import java.util.List;


public class SaveSpecificInstructionRequestDTO {
    private boolean isSpecificInstructionDetailUpdated;
    private boolean isFromManufacturingPlan;
    private boolean isSpecificInstructionCommentUpdated;
    private String specificInstructionCommentText;
    private SnSpecInstructions snSpecificInstruction;
    private List<Long> attachmentGrpList;
    private List<Long> visibleAttachmentGrpList;
    private String mfgPlanBusinessUnit;

    public void setIsSpecificInstructionDetailUpdated(boolean isSpecificInstructionDetailUpdated) {
        this.isSpecificInstructionDetailUpdated = isSpecificInstructionDetailUpdated;
    }

    public void setSnSpecificInstruction(SnSpecInstructions snSpecificInstruction) {
        this.snSpecificInstruction = snSpecificInstruction;
    }

    public void setIsSpecificInstructionCommentUpdated(boolean isSpecificInstructionCommentUpdated) {
        this.isSpecificInstructionCommentUpdated = isSpecificInstructionCommentUpdated;
    }

    public void setSpecificInstructionCommentText(String specificInstructionCommentText) {
        this.specificInstructionCommentText = specificInstructionCommentText;
    }

    public boolean isIsSpecificInstructionDetailUpdated() {
        return isSpecificInstructionDetailUpdated;
    }

    public SnSpecInstructions getSnSpecificInstruction() {
        return snSpecificInstruction;
    }

    public boolean isIsSpecificInstructionCommentUpdated() {
        return isSpecificInstructionCommentUpdated;
    }

    public String getSpecificInstructionCommentText() {
        return specificInstructionCommentText;
    }

    public boolean isIsFromManufacturingPlan() {
        return isFromManufacturingPlan;
    }
    
    public void setIsFromManufacturingPlan(boolean isFromManufacturingPlan) {
        this.isFromManufacturingPlan = isFromManufacturingPlan;
    }

    public List<Long> getAttachmentGrpList() {
        return attachmentGrpList;
    }

    public void setAttachmentGrpList(List<Long> attachmentGrpList) {
        this.attachmentGrpList = attachmentGrpList;
    }

    public List<Long> getVisibleAttachmentGrpList() {
        return visibleAttachmentGrpList;
    }

    public void setVisibleAttachmentGrpList(List<Long> visibleAttachmentGrpList) {
        this.visibleAttachmentGrpList = visibleAttachmentGrpList;
    }

    public String getMfgPlanBusinessUnit() {
        return mfgPlanBusinessUnit;
    }

    public void setMfgPlanBusinessUnit(String mfgPlanBusinessUnit) {
        this.mfgPlanBusinessUnit = mfgPlanBusinessUnit;
    }
}
