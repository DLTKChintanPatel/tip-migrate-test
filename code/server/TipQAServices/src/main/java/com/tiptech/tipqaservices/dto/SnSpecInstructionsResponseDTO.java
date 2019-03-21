/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SnSpecInstructionsResponseDTO extends BaseDTO{
    private List<SnSpecInstructions> snSpecInstructionsList;
    private String snSpecTextHtml;
    private List<Long> attachmentGrpViewableList;
    private List<Long> attachmentGrpList;

    public List<SnSpecInstructions> getSnSpecInstructionsList() {
        return snSpecInstructionsList;
    }

    public void setSnSpecInstructionsList(List<SnSpecInstructions> snSpecInstructionsList) {
        this.snSpecInstructionsList = snSpecInstructionsList;
    }

    public String getSnSpecTextHtml() {
        return snSpecTextHtml;
    }

    public void setSnSpecTextHtml(String snSpecTextHtml) {
        this.snSpecTextHtml = snSpecTextHtml;
    }

    public List<Long> getAttachmentGrpViewableList() {
        return attachmentGrpViewableList;
    }

    public void setAttachmentGrpViewableList(List<Long> attachmentGrpViewableList) {
        this.attachmentGrpViewableList = attachmentGrpViewableList;
    }

    public List<Long> getAttachmentGrpList() {
        return attachmentGrpList;
    }

    public void setAttachmentGrpList(List<Long> attachmentGrpList) {
        this.attachmentGrpList = attachmentGrpList;
    }

    
    
    
}
