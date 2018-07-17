/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;


public class SaveSpecificInstructionRequestDTO {
    private boolean isSpecificInstructionDetailUpdated;
    private boolean isSpecificInstructionCommentUpdated;
    private String specificInstructionCommentText;
    private SnSpecInstructions snSpecificInstruction;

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
}
